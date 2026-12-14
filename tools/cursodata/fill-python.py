"""Runs the ```python blocks of each lesson like a notebook (one namespace per lesson, in order)
and writes the real output under blocks followed by <!-- result -->.
Flags after ```python:  norun (skip)  error (the block is expected to raise; show the error line).
Figures left open after a block are saved to <img_dir>/<lesson>-<n>.png and embedded.
Usage: python fill-python.py <lessons_dir> <data_dir> <img_dir> <img_url_prefix>"""
import ast, contextlib, io, os, re, shutil, sys, tempfile, traceback, warnings
from pathlib import Path

import matplotlib
matplotlib.use("Agg")
import matplotlib.pyplot as plt
import numpy as np
import pandas as pd

lessons_dir, data_dir, img_dir, img_url = Path(sys.argv[1]).resolve(), Path(sys.argv[2]).resolve(), Path(sys.argv[3]).resolve(), sys.argv[4]
img_dir.mkdir(parents=True, exist_ok=True)
warnings.filterwarnings("ignore", message=".*non-interactive.*")

BLOCK = re.compile(r"```python([^\n]*)\n(.*?)```(\n\n?<!-- result -->)?", re.S)


def fmt_cell(v, decimals):
    if v is None or (isinstance(v, float) and np.isnan(v)):
        return "NaN"
    if v is pd.NaT:
        return "NaT"
    if isinstance(v, pd.Timestamp):
        return str(v.date()) if v == v.normalize() else str(v)
    if isinstance(v, (float, np.floating)):
        return f"{v:.{decimals}f}"
    if isinstance(v, (bool, np.bool_)):
        return str(bool(v))
    s = str(v)
    return s.replace("|", "\\|").replace("\n", " ")


def col_decimals(s):
    if not pd.api.types.is_float_dtype(s):
        return 0
    vals = s.dropna().astype(float)
    if vals.empty:
        return 1
    for d in range(0, 5):
        if np.allclose(vals.round(d), vals, atol=1e-9, rtol=0):
            return max(d, 1)
    return 4


def df_to_md(df):
    n_rows, n_cols = df.shape
    shown = df if n_rows <= 20 else pd.concat([df.head(10), df.tail(5)])
    idx_names = [str(n) if n is not None else "" for n in (shown.index.names or [None])]
    cols = [" / ".join(map(str, c)) if isinstance(c, tuple) else str(c) for c in shown.columns]
    decs = [col_decimals(df[c]) for c in df.columns]
    head = "| " + " | ".join(idx_names + cols) + " |"
    sep = "|" + "|".join([" --- "] * (len(idx_names) + len(cols))) + "|"
    lines = [head, sep]
    idx_dec = col_decimals(pd.Series(df.index)) if df.index.nlevels == 1 else 0
    for i, (ix, row) in enumerate(shown.iterrows()):
        if n_rows > 20 and i == 10:
            lines.append("| " + " | ".join(["…"] * (len(idx_names) + len(cols))) + " |")
        ixs = list(ix) if isinstance(ix, tuple) else [ix]
        cells = [fmt_cell(x, idx_dec) for x in ixs] + [fmt_cell(v, d) for v, d in zip(row.tolist(), decs)]
        lines.append("| " + " | ".join(cells) + " |")
    lines.append("")
    lines.append(f'<p class="rows">{n_rows} {"linha" if n_rows == 1 else "linhas"} × {n_cols} {"coluna" if n_cols == 1 else "colunas"}</p>')
    return "\n".join(lines)


def render(value):
    if isinstance(value, pd.DataFrame):
        return df_to_md(value)
    if isinstance(value, pd.Series):
        name = value.name if value.name is not None else ""
        md = df_to_md(value.to_frame(name=name))
        return md.replace(f'× 1 coluna</p>', "</p>").replace(" linhas </p>", " linhas</p>").replace(" linha </p>", " linha</p>")
    if isinstance(value, pd.Index):
        value = list(value)
    return "```text\n" + repr(value) + "\n```"


def run_block(code, ns):
    """exec all statements, eval the last one if it is an expression. Returns (stdout, value, has_value)."""
    tree = ast.parse(code)
    last = None
    if tree.body and isinstance(tree.body[-1], ast.Expr):
        last = ast.Expression(tree.body.pop().value)
    out = io.StringIO()
    with contextlib.redirect_stdout(out):
        exec(compile(tree, "<lesson>", "exec"), ns)
        val = eval(compile(last, "<lesson>", "eval"), ns) if last is not None else None
    return out.getvalue(), val, last is not None


failures = 0
for f in sorted(p for p in lessons_dir.iterdir() if re.fullmatch(r"\d-\d\d\.md", p.name)):
    # strip old results of PYTHON blocks only (SQL results in mixed lessons belong to fill-results.mjs)
    md = re.sub(r"(```python[^\n]*\n(?:(?!```).)*?```\n\n?<!-- result -->)(?:(?!<!-- result -->).)*?<!-- /result -->",
                r"\1", f.read_text(), flags=re.S)
    work = Path(tempfile.mkdtemp())
    for item in data_dir.iterdir():
        (shutil.copytree if item.is_dir() else shutil.copy)(item, work / item.name)
    cwd = os.getcwd(); os.chdir(work); sys.path.insert(0, str(work))
    ns = {"__name__": "__main__"}
    plt.close("all")
    pd.reset_option("display")
    out, last, n, nfig = [], 0, 0, 0
    for m in BLOCK.finditer(md):
        out.append(md[last:m.start()]); last = m.end()
        flags, code, res = m.group(1).strip(), m.group(2), m.group(3)
        n += 1
        if "norun" in flags:
            out.append(m.group(0)); continue
        parts = []
        try:
            stdout, val, has_val = run_block(code, ns)
            if "error" in flags:
                failures += 1; print(f"FAIL {f.name} block {n}: expected an error, none raised", file=sys.stderr)
            if stdout.strip():
                parts.append("```text\n" + stdout.rstrip("\n") + "\n```")
            if has_val and val is not None and not isinstance(val, (matplotlib.axes.Axes, matplotlib.figure.Figure)) \
                    and type(val).__module__.split(".")[0] not in ("matplotlib", "seaborn"):
                parts.append(render(val))
        except Exception as e:
            if "error" in flags:
                parts.append("```text\n" + f"{type(e).__name__}: {e}".strip() + "\n```")
            else:
                failures += 1
                print(f"FAIL {f.name} block {n}:\n{code}\n{traceback.format_exc()}", file=sys.stderr)
                out.append(m.group(0)); continue
        figs = [plt.figure(i) for i in plt.get_fignums()]
        for fig in figs:
            nfig += 1
            name = f"{f.stem}-{nfig}.png"
            fig.savefig(img_dir / name, dpi=110, bbox_inches="tight")
            parts.append(f'<img class="plot" src="{img_url}/{name}" alt="Gráfico gerado pelo código acima">')
        plt.close("all")
        if res:
            body = "\n\n".join(parts) if parts else "```text\n(sem saída)\n```"
            out.append(f"```python{m.group(1)}\n{code}```\n\n<!-- result -->\n\n{body}\n\n<!-- /result -->")
        else:
            out.append(m.group(0))
    out.append(md[last:])
    f.write_text("".join(out))
    os.chdir(cwd); sys.path.remove(str(work)); shutil.rmtree(work)
    print(f"ok {f.name}: {n} blocks")
if failures:
    print(f"{failures} failing block(s)", file=sys.stderr); sys.exit(1)
