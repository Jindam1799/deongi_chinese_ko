# 덩이 중국어

한국에서 날아온 씨앗 덩이가 북경에서 중국어를 배우는 이야기. 한국인을 위한 HSK 단어 학습 웹앱이에요.

- 새 HSK 3.0 1~5급 단어 3,600개와 짝꿍어휘
- 병음과 성조, 퀴즈, 카드, 복습, 진도표, 학습 일기
- 게임: 풍선 탄 덩이, 덩이점프, 지붕 사자 와와, 오늘의 문제
- 문법, 쓰기: 준비 중

## 고칠 때

| 하고 싶은 일 | 파일 |
| --- | --- |
| 단어, 뜻, 짝꿍어휘 | `data/hsk1.js` ~ `hsk5.js` (`한자|병음|뜻|짝꿍=병음=뜻;…`, `#주제`) |
| 오늘의 문제 | `data/daily.js` |
| 북경 풍경과 사람들 | `beijing.js`, `manzara.js` |
| 거리 동물 | `kedi.js` |
| 게임 그림 | `tools/oyun_art.js` → `python3 tools/oyun_art.py` |

새 버전을 올릴 때는 `sw.js`의 `VERSION`과 `index.html`의 `?v=`를 함께 올려요.

© 2026 JINDAM LANGUAGE LAB (WONJU). 자세한 내용은 [LICENSE](LICENSE).

## 중국어 음성
- `audio/v1`: 1~3급. 4·5급은 `config.js`의 `aiVoiceShared`(공용 음성 `JINDAM_CHINESE_JINAH/voice/v2`)에서 읽음. 그 폴더를 지우거나 옮기면 4·5급은 기기 음성으로 나옴
- `audio/x1`: 빠진 소리(`tools/ses_ek.json`)를 맥에서 채운 것
  `curl -fsSL https://raw.githubusercontent.com/Jindam1799/deongi_chinese_ko/main/tools/ses_mac.py -o /tmp/deongi_ses.py && python3 /tmp/deongi_ses.py`
