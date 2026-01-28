# Equivalent to "npm run dev"
dev:
	air

start:
	go run ./cmd/api/main.go

# Equivalent to "npx prisma generate"
gen:
	go run github.com/steebchen/prisma-client-go generate

# Equivalent to "npx prisma db push"
db-push:
	npx prisma db push

# Combine commands: Update DB schema then generate client
sync: db-push gen