import json
from pathlib import Path


def inspect(file):
    data = json.loads(Path(file).read_text(encoding="utf-8-sig"))
    if not isinstance(data, dict):
        raise ValueError("JSON 객체가 필요합니다.")
    return {k: data[k].strip() for k in ("preference", "goal") if isinstance(data.get(k), str) and data[k].strip()}


if __name__ == "__main__":
    import argparse
    cli = argparse.ArgumentParser()
    cli.add_argument("path")
    print(json.dumps(inspect(cli.parse_args().path), ensure_ascii=False, indent=2))
