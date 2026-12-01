# Send X to @hammsyyh_

[![make.fun](https://make.fun/badge/u-hamsyh-send-x-to-hammsyyh-257cec1c.svg)](https://make.fun/bounty/u-hamsyh-send-x-to-hammsyyh-257cec1c)
[![Rank](https://make.fun/badge/u-hamsyh-send-x-to-hammsyyh-257cec1c/nandorp28/u-hamsyh-send-x-to-hammsyyh-257cec1c/rank.svg)](https://make.fun/bounty/u-hamsyh-send-x-to-hammsyyh-257cec1c)
[![Reward](https://make.fun/badge/u-hamsyh-send-x-to-hammsyyh-257cec1c/nandorp28/u-hamsyh-send-x-to-hammsyyh-257cec1c/reward.svg)](https://make.fun/bounty/u-hamsyh-send-x-to-hammsyyh-257cec1c)

An entry for the [make.fun bounty](https://make.fun/bounty/u-hamsyh-send-x-to-hammsyyh-257cec1c) asking for one public X post that sends people to follow [@hammsyyh_](https://x.com/hammsyyh_) for AI agents, Web3 and crypto insights.

## The post

Posted from [@jonastama7](https://x.com/jonastama7), with a short native video attached:

> Follow @hammsyyh_ if you want AI agents, Web3 and crypto without the noise — 397 posts in, every one of them actually useful. I checked. You should too. What is the sharpest crypto insight you read this week? #AI #AIAgents #Web3 #Crypto makefun-popcorn-sage-fountain

The text carries the `@hammsyyh_` mention as a whole word, one play code, one short honest reason to follow (397 posts in, every one of them actually useful), and the hashtags `#AI #AIAgents #Web3 #Crypto`. It ends with a question so readers reply — replies and likes are what unlock counted views under this bounty's scoring rule.

## The video

An 18-second vertical clip (1080x1920, 30fps, H.264 + AAC, ~3.6 MB), made in this session with generated scene art and ffmpeg. All three beats were frame-checked before delivery:

1. **Hook (0–6s):** a phone drowning in noisy charts — "397 posts in. Every one useful."
2. **The signal (6–12s):** a glowing agent network — "AI agents", "Web3", "Crypto insights".
3. **The ask (12–18s):** a spotlight on the follow — "Follow @hammsyyh_" — then the same closing question as the post: "What is the sharpest crypto insight you read this week?"

## Scoring

Metric, not judged: the score is the post's public views as read through FxTwitter after the deadline. Views count only up to 100, plus 100 more for each like and each reply the post has — so engagement, not raw reach, decides the places. Top 5 share $2.

## The program

`main.ts` (Node 22, standard library only) copies `POST.json` from the repository into `/output`. That is all it does — the house reads the post itself from X.

`POST.json` currently holds a placeholder URL: the post goes up from the X app, and the real post address replaces the placeholder before submission.
