import runpy, sys, json
source, suite = sys.argv[1:3]
solve = runpy.run_path(source)["solve"]
with open(suite, encoding="utf8") as stream:
    cases = json.load(stream)
for item in cases:
    result = solve(item["input"])
    if result != item["expected"]:
        raise AssertionError((item["input"], item["expected"], result))
print(len(cases), "checks passed for", source)
