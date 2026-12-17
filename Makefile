.PHONY: build test demo grafico serve assets check clean
build:
	./bin/ara1381 --version
test:
	node --test tests/*.test.ts
demo:
	./bin/ara1381 demo
grafico:
	./bin/ara1381 grafico assets/grafico.svg
serve:
	./bin/ara1381 serve
assets:
	python3 tools/make_assets.py
check: test
	@tmp=$$(mktemp); ./bin/ara1381 grafico $$tmp && diff assets/grafico.svg $$tmp; rm -f $$tmp
	./bin/ara1381 demo > /dev/null
	./bin/ara1381 guide exemplo/historias.json > /dev/null
clean:
	rm -rf node_modules dist __pycache__ tools/__pycache__
