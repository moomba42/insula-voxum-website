FROM oven/bun AS build
WORKDIR /app

# Dependencies
COPY package.json bun.lock ./
RUN bun install

FROM build AS server-build
# Source
COPY ./src ./src
ENV NODE_ENV=production
RUN bun build \
	--compile \
	--minify-whitespace \
	--minify-syntax \
	--outfile server \
	src/index.ts

FROM build AS styles-build
COPY ./styles ./styles
RUN bun run compile-styles

FROM gcr.io/distroless/base
WORKDIR /app
COPY --from=server-build /app/server server
COPY ./public ./public
COPY --from=styles-build /app/public/generated/styles.css ./public/generated/styles.css

ENV NODE_ENV=production
CMD [ "./server" ]
EXPOSE 3000/tcp
