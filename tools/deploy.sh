#!/bin/sh
# 打包并把 dist 作为一次新提交推到 gh-pages：sh tools/deploy.sh [附加的提交说明]
# 用独立索引拼出提交，不切分支、不动工作区，也不强推。
set -e
cd "$(dirname "$0")/.."
npm run build
touch dist/.nojekyll
git fetch -q origin gh-pages:refs/remotes/origin/gh-pages 2>/dev/null || true
GIT_INDEX_FILE="$(git rev-parse --absolute-git-dir)/deploy-index"; export GIT_INDEX_FILE
rm -f "$GIT_INDEX_FILE"
git --work-tree=dist add -A
tree=$(git write-tree)
rm -f "$GIT_INDEX_FILE"
parent=$(git rev-parse -q --verify refs/remotes/origin/gh-pages || true)
commit=$(git commit-tree "$tree" ${parent:+-p "$parent"} -m "发布 $(git rev-parse --short HEAD)" ${1:+-m "$1"})
git push origin "$commit:refs/heads/gh-pages"
