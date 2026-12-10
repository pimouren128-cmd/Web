---
title: Git 常用命令速查
description: 日常最高频的 Git 命令一页速查：分支、暂存、撤销与远程协作。
pubDate: 2026-12-08
category: 工具
mood: 😎
weather: 晴
tags: [Git, 速查]
---

## 日常三板斧

```bash
git status            # 看当前改了什么
git add .             # 暂存全部改动
git commit -m "描述"   # 提交
git push              # 推送到远程
```

## 分支操作

```bash
git branch feat-x        # 创建分支
git checkout feat-x      # 切换分支
git switch -c feat-x     # 创建并切换（新写法）
git merge feat-x         # 合并到当前分支
git branch -d feat-x     # 删除已合并的分支
```

## 撤销与找回

| 场景 | 命令 |
| --- | --- |
| 改乱了还没 add | `git restore <文件>` |
| add 了想退出暂存 | `git restore --staged <文件>` |
| 已 commit 想改说明 | `git commit --amend` |
| 想看历史 | `git log --oneline --graph` |
| 找回误删的提交 | `git reflog` |

> `git reflog` 是后悔药：只要仓库还在，90 天内的操作记录都能翻出来。

## 远程

```bash
git remote -v                 # 查看远程地址
git fetch origin              # 拉取远程更新（不合并）
git pull                      # 拉取并合并
git push -u origin main       # 首次推送并建立跟踪
```
