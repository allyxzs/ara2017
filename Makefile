.PHONY: build test demo grafico serve assets check clean
build:
	./bin/ara2017 --version
test:
	node --test tests/*.test.ts
demo:
	./bin/ara2017 demo
grafico:
	./bin/ara2017 grafico > assets/grafico.svg
serve:
	./bin/ara2017 serve
assets:
	python3 tools/make_assets.py
check: test
	./bin/ara2017 grafico > /tmp/ara2017-grafico-check.svg
	diff assets/grafico.svg /tmp/ara2017-grafico-check.svg
	./bin/ara2017 demo > /dev/null
	./bin/ara2017 board exemplo/items.json > /dev/null
clean:
	rm -rf node_modules dist __pycache__ tools/__pycache__
