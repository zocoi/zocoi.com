# zocoi.com

zocoi.com — the work and writing of Hung Dao.

## Requirements

- Ruby 4.0.10 (Homebrew: `brew install ruby`)
- Bundler 4.1.0

Homebrew's Ruby is keg-only, so put it on your path first:

```sh
export PATH="/opt/homebrew/opt/ruby/bin:$PATH"
ruby -v   # ruby 4.0.10
```

## Getting started

```sh
bundle install
bundle exec jekyll serve --host 127.0.0.1
```

The site runs at <http://127.0.0.1:4000>.

Build only:

```sh
bundle exec jekyll build
```

`jekyll-admin` is no longer used; the Markdown files are the source of truth.

## Deploy

Netlify builds the site from `master` and deploys to <https://zocoi.com>. The
build reads `.ruby-version` (4.0.10). If the Netlify build image cannot install
that version, set `RUBY_VERSION` in the Netlify UI to `3.4.x` as a fallback and
note it; the local Ruby 4.0.10 build is the source of truth.
