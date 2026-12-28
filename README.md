# AI Passport

Extract only the preference and goal strings from a user-prepared JSON object. Review the output before sharing it. Automatic conversation import is planned.

Requires Python 3.10+ and no extra packages. Run the commands below from the project root.

# AI 기억 이식 프로그램

초기 개발용 프로토타입입니다. 직접 선택한 선호와 프로젝트 목표만 로컬에서 정리합니다. 외부 전송과 자동 설치는 수행하지 않습니다.

## 실행

Python 3.10 이상에서 추가 패키지 없이 실행합니다.

```sh
python app.py sample.json
python -m unittest
```

## 개발 예정

대화 내보내기 파일 읽기 → 민감정보 검토 → 사용자 승인 후 요약본 저장

실제 고객 자료와 인증 정보는 저장소에 올리지 마세요.
