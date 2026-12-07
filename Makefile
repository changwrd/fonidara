.PHONY: install dev build lint db-seed

install:
	npm install

dev:
	npm run dev

build:
	npm run build

lint:
	npm run lint
	npx tsc --noEmit

db-seed:
	npx tsx scripts/seed.ts