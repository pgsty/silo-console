// Copyright (c) 2026 Pigsty
// SPDX-License-Identifier: AGPL-3.0-or-later
// AI-assisted translation; see ../../README.md for review and maintenance.

import type { Dictionary } from "../../catalog";

const messages: Dictionary = {
  "Users inherit policies from their groups. Access is denied unless explicitly granted.":
    "사용자는 소속 그룹에서 정책을 상속합니다. 명시적으로 허용되지 않는 한 액세스가 거부됩니다.",
  "Policies define allowed actions and resources for users and groups.":
    "정책은 사용자와 그룹에 허용되는 작업 및 리소스를 정의합니다.",
  "IAM policies": "IAM 정책",
  "Access keys inherit their parent user’s permissions. An inline policy can only restrict them further.":
    "액세스 키는 상위 사용자의 권한을 상속합니다. 인라인 정책은 권한을 추가로 제한하는 용도로만 사용할 수 있습니다.",
  "Access keys": "액세스 키",
  "Configure a destination, then add bucket notification rules to send S3 events to it.":
    "대상을 구성한 다음 S3 이벤트를 전송할 버킷 알림 규칙을 추가하세요.",
  "Event destinations": "이벤트 대상",
  "SILO version": "SILO 버전",
  "Raw JSON": "원본 JSON",
  "Recursive inspections can be expensive. Limit the bucket and path before starting.":
    "재귀 검사는 비용이 많이 들 수 있습니다. 시작하기 전에 버킷과 경로 범위를 제한하세요.",
  "Open Help for examples, or read the":
    "예시는 도움말을 열어 확인하거나 다음을 참고하세요:",
  Tasks: "작업",
  "Tasks: {count} running": "작업: {count}개 실행 중",
  "Close Tasks": "작업 닫기",
  "Object operations": "객체 작업",
  Running: "실행 중",
  Finished: "종료됨",
  Queued: "대기 중",
  Completed: "완료됨",
  "No running tasks": "실행 중인 작업이 없습니다",
  "No finished tasks": "완료된 작업이 없습니다",
  "Clear finished": "완료된 항목 지우기",
  "ZIP download": "ZIP 다운로드",
  "Browser handoff": "브라우저로 전달됨",
  "Task progress": "작업 진행률",
  "Waiting for data": "데이터 대기 중",
  "Remove task": "작업 제거",
  "Cancel task": "작업 취소",
  "Retry failed": "실패 항목 재시도",
  "Open bucket/prefix": "버킷/접두사 열기",
  "{done}/{total} completed · {failed} failed · {cancelled} cancelled":
    "{done}/{total} 완료 · {failed} 실패 · {cancelled} 취소됨",
  "{bytes} bytes received": "{bytes}바이트 수신됨",
  "Handoff is complete; final download progress is unavailable here.":
    "전달이 완료되었습니다. 최종 다운로드 진행률은 여기에서 확인할 수 없습니다.",
  "Counts represent selected targets. Progress within a folder or version cleanup is unavailable.":
    "개수는 선택한 대상을 나타냅니다. 폴더 내부 또는 버전 정리의 개별 진행률은 표시되지 않습니다.",
  "Completed changes remain in place. In-flight requests may have reached the server; inspect before repeating them.":
    "완료된 변경 사항은 그대로 유지됩니다. 처리 중인 요청이 서버에 도달했을 수 있으므로 다시 시도하기 전에 확인하세요.",
  "Review {count} results": "결과 {count}건 확인",
  "Server outcome is unconfirmed. Inspect this object before another operation.":
    "서버 처리 결과가 확인되지 않았습니다. 다른 작업을 수행하기 전에 이 객체를 검사하세요.",
  "Task failed: {name}": "작업 실패: {name}",
  "Task completed: {name}": "작업 완료: {name}",
  "Open Tasks to inspect the results.":
    "결과를 확인하려면 작업을 여세요.",
  "The request failed. Inspect the object before trying again.":
    "요청에 실패했습니다. 다시 시도하기 전에 객체를 확인하세요.",
  "Tasks are still running": "작업이 아직 실행 중입니다",
  "Stay here": "이 페이지에 머무르기",
  "Cancel tasks and leave": "작업 취소 후 나가기",
  "Leave page": "페이지 나가기",
  "Leaving this session cancels queued and running tasks. Changes already completed on the server remain in place.":
    "이 세션을 벗어나면 대기 중이거나 실행 중인 작업이 취소됩니다. 서버에서 이미 완료된 변경 사항은 그대로 유지됩니다.",
  "Tasks will continue in this session. You can check their progress in Tasks on another page.":
    "작업은 이 세션에서 계속 실행됩니다. 다른 페이지의 작업 메뉴에서 진행 상황을 확인할 수 있습니다.",
  "Delete Versions": "버전 삭제",
  "Cluster health": "클러스터 상태",
  "servers online": "서버 온라인",
  "{count} drives online": "드라이브 {count}개 온라인",
  "{count} server(s) offline": "서버 {count}대 오프라인",
  "{count} drive(s) offline": "드라이브 {count}개 오프라인",
  "{count} drive(s) healing": "드라이브 {count}개 복구 중",
  "Drive {drive} is at least 95% full. The server may reject writes.":
    "드라이브 {drive}의 사용량이 95% 이상입니다. 서버가 쓰기를 거부할 수 있습니다.",
  "Drive {drive} is at least 85% full.":
    "드라이브 {drive}의 사용량이 85% 이상입니다.",
  "Configuration changes are waiting for a server restart.":
    "구성 변경 사항은 서버 재시작 후 적용됩니다.",
  "Some server or drive health information is unavailable.":
    "일부 서버 또는 드라이브 상태 정보를 사용할 수 없습니다.",
  "Capacity is incomplete. Only reported drive measurements are shown.":
    "용량 정보가 불완전합니다. 보고된 드라이브 측정값만 표시됩니다.",
  "Generate health report": "상태 보고서 생성",
  "No servers reported": "보고된 서버가 없습니다",
  Server: "서버",
  "Just started": "방금 시작됨",
  "Hide drives for {server}": "{server}의 드라이브 숨기기",
  "Show drives for {server}": "{server}의 드라이브 표시",
  "No drive information available": "사용 가능한 드라이브 정보가 없습니다",
  "Drives on {server}": "{server}의 드라이브",
  "{used} / {total} used": "{total} 중 {used} 사용됨",
  "Drive usage: {drive}": "드라이브 사용량: {drive}",
  "Refresh failed. The last received data is still shown.":
    "새로고침에 실패했습니다. 마지막으로 수신한 데이터가 계속 표시됩니다.",
  "Could not load deployment information. Try refreshing.":
    "배포 정보를 불러올 수 없습니다. 새로고침해 보세요.",
  "Deployment statistics": "배포 통계",
  "of {total} raw capacity": "전체 원시 용량 {total} 중",
  "{available} available": "{available} 사용 가능",
  Data: "데이터",
  objects: "개 객체",
  Alerts: "경고",
  "Health information unavailable": "상태 정보를 사용할 수 없습니다",
  "All systems normal": "모든 시스템 정상",
  "Quick actions": "빠른 작업",
  "No quick actions available for your permissions.":
    "현재 권한으로 사용할 수 있는 빠른 작업이 없습니다.",
  "Read & write": "읽기 및 쓰기",
  "Delete bucket": "버킷 삭제",
  "Actions for {bucket}": "{bucket}에 대한 작업",
  "Select {bucket}": "{bucket} 선택",
  "Object lock": "객체 잠금",
  Created: "생성일",
  "Select all visible buckets": "표시된 모든 버킷 선택",
  "Bucket rows": "버킷 행",
  "The bucket list could not be loaded.": "버킷 목록을 불러올 수 없습니다.",
  "Select one or more buckets first.": "먼저 버킷을 하나 이상 선택하세요.",
  "configure the selected buckets": "선택한 버킷 구성",
  "Search buckets": "버킷 검색",
  "Bucket view": "버킷 보기",
  Cards: "카드",
  "{count} buckets selected": {
    other: "{count}개 버킷 선택됨",
  },
  "{count} bucket selected": "{count}개 버킷 선택됨",
  "No buckets match “{q}”": "“{q}”와(과) 일치하는 버킷이 없습니다",
  "Clear filter": "필터 지우기",
  "Built-in · Modified": "기본 제공 · 수정됨",
  "Actions for {name}": "{name}에 대한 작업",
  "Reset to default": "기본값으로 초기화",
  "Could not load policies": "정책을 불러올 수 없습니다",
  "Refresh to try again.": "새로고침하여 다시 시도하세요.",
  "Create a policy to define permissions for users and groups.":
    "사용자와 그룹의 권한을 정의하는 정책을 생성합니다.",
  "Could not update policy": "정책을 업데이트할 수 없습니다",
  "Reset policy {name} to its default definition?":
    "정책 {name}을(를) 기본 정의로 초기화하시겠습니까?",
  "The built-in policy will be restored to the SILO default definition.":
    "기본 제공 정책이 SILO 기본 정의로 복원됩니다.",
  "Loading attachment information…": "연결 정보를 불러오는 중…",
  "This policy has changed or is no longer available. Refresh the list.":
    "이 정책이 변경되었거나 더 이상 사용할 수 없습니다. 목록을 새로고침하세요.",
  "Attachment information is unavailable.": "연결 정보를 사용할 수 없습니다.",
  "This policy is attached to {users} users and {groups} groups.":
    "이 정책은 사용자 {users}명 및 그룹 {groups}개에 연결되어 있습니다.",
  "Their permissions will follow the default definition.":
    "해당 대상의 권한은 기본 정의를 따르게 됩니다.",
  "They will lose the permissions it grants.":
    "해당 대상은 이 정책이 부여하는 권한을 잃게 됩니다.",
  "Could not load policy. Refresh to try again.":
    "정책을 불러올 수 없습니다. 새로고침하여 다시 시도하세요.",
  "Could not load policy": "정책을 불러올 수 없습니다",
  "Could not load users for this policy":
    "이 정책의 사용자를 불러올 수 없습니다",
  "Could not load groups for this policy":
    "이 정책의 그룹을 불러올 수 없습니다",
  "Built-in policies can be overridden by saving a modified version; you can reset it later.":
    "수정된 버전을 저장하여 기본 제공 정책을 재정의할 수 있으며, 나중에 초기화할 수 있습니다.",
  "Override policy": "정책 재정의",
  "Cancel editing": "편집 취소",
  "Direct policies": "직접 연결된 정책",
  "Policies inherited through groups": "그룹을 통해 상속된 정책",
  "Access-key count is unavailable.": "액세스 키 수를 사용할 수 없습니다.",
  "Group policy information is unavailable.":
    "그룹 정책 정보를 사용할 수 없습니다.",
  "Also assigned directly": "직접 할당됨",
  "From groups:": "소속 그룹:",
  "Group policies could not be loaded.": "그룹 정책을 불러올 수 없습니다.",
  "Group is disabled; its policies are not inherited.":
    "그룹이 비활성화되어 있어 정책이 상속되지 않습니다.",
  "Group status is unavailable; inherited permissions are unknown.":
    "그룹 상태를 확인할 수 없어 상속된 권한을 알 수 없습니다.",
  "No inherited group policies": "상속된 그룹 정책이 없습니다",
  "Some group policies are unavailable. Refresh to try again.":
    "일부 그룹 정책을 사용할 수 없습니다. 새로고침하여 다시 시도하세요.",
  "Could not load user": "사용자를 불러올 수 없습니다",
  "Could not update user status": "사용자 상태를 업데이트할 수 없습니다",
  "Edit replication": "복제 편집",
  "Page not found": "페이지를 찾을 수 없습니다",
  "Go to Buckets": "버킷으로 이동",
  "Go back": "뒤로 가기",
  "Read the documentation": "문서 읽기",
  "You do not have permission to view this page":
    "이 페이지를 볼 수 있는 권한이 없습니다",
  "Ask your administrator for access. This page checks the following IAM actions:":
    "관리자에게 액세스 권한을 요청하세요. 이 페이지는 다음 IAM 작업을 확인합니다:",
  "Required IAM actions": "필수 IAM 작업",
  "Encryption is not configured": "암호화가 구성되지 않았습니다",
  "Configure KES or KMS on the SILO server to manage encryption keys in Console.":
    "콘솔에서 암호화 키를 관리하려면 SILO 서버에 KES 또는 KMS를 구성하세요.",
  "Local identity management is unavailable":
    "로컬 ID 관리 기능을 사용할 수 없습니다",
  "LDAP is enabled. Manage users and groups in your LDAP directory; connection settings are available on the LDAP configuration page.":
    "LDAP가 활성화되어 있습니다. LDAP 디렉터리에서 사용자와 그룹을 관리하세요. 연결 설정은 LDAP 구성 페이지에서 확인할 수 있습니다.",
  "Tier creation is unavailable": "계층 생성을 사용할 수 없습니다",
  "This Console requires a distributed server setup to add a remote storage tier.":
    "원격 스토리지 계층을 추가하려면 분산 서버 설정이 필요합니다.",
  "This page is unavailable in object browser mode":
    "객체 브라우저 모드에서는 이 페이지를 사용할 수 없습니다",
  "This Console is configured for object browsing only. Ask your administrator to enable the full Console to use this page.":
    "이 콘솔은 객체 탐색 전용으로 구성되어 있습니다. 이 페이지를 사용하려면 관리자에게 전체 콘솔 활성화를 요청하세요.",
  "Prometheus is configured but unreachable":
    "Prometheus가 구성되었지만 연결할 수 없습니다",
  "Check the Prometheus address, network access and authentication, then retry.":
    "Prometheus 주소, 네트워크 액세스 및 인증 정보를 확인한 후 다시 시도하세요.",
  "Advanced metrics need Prometheus": "고급 지표에는 Prometheus가 필요합니다",
  "Configure Prometheus to collect SILO metrics, then set the URL for your deployment and restart the corresponding service.":
    "SILO 지표를 수집하도록 Prometheus를 구성한 다음, 배포 환경에 맞는 URL을 설정하고 해당 서비스를 다시 시작하세요.",
  "Standalone Console": "독립 실행형 콘솔",
  "Console embedded in SILO": "SILO 내장 콘솔",
  "Optional standalone settings": "선택적 독립 실행형 설정",
  "Bearer token: ": "Bearer 토큰: ",
  "Or basic authentication: ": "또는 기본 인증: ",
  "Embedded settings: ": "내장 설정: ",
  Icons: "아이콘",
  "Create bucket": "버킷 생성",
  "Edit {label}": "{label} 편집",
  "Calculating…": "계산 중…",
  "The server has not finished computing usage yet.":
    "서버가 아직 사용량 계산을 완료하지 않았습니다.",
  "Calculated {time}": "{time}에 계산됨",
  "Updated {time}": "{time}에 업데이트됨",
  "Permission required": "권한이 필요합니다",
  "Ask your administrator to grant the following IAM actions.":
    "관리자에게 다음 IAM 작업 권한을 부여해 달라고 요청하세요.",
  "More actions": "추가 작업",
  "Equivalent mcli command": "동일한 mcli 명령",
  Copied: "복사됨",
  "Copy failed. Select and copy the command.":
    "복사에 실패했습니다. 명령을 선택하여 직접 복사하세요.",
  "Copy commands": "명령 복사",
  "Replace ALIAS with your configured mcli alias (for example, {alias}).":
    "ALIAS를 구성된 mcli 별칭(예: {alias})으로 바꾸세요.",
  "Replace ALIAS with your configured mcli alias.":
    "ALIAS를 구성된 mcli 별칭으로 바꾸세요.",
  "Loading…": "불러오는 중…",
  "SILO primitives": "SILO 기본 요소",
  "Shared building blocks for storage, identity and monitoring.":
    "스토리지, ID 및 모니터링을 위한 공용 구성 요소입니다.",
  "Healthy capacity": "정상 용량",
  "Capacity warning": "용량 경고",
  "Above the 85% warning threshold": "85% 경고 임계값을 초과했습니다",
  "Capacity critical": "용량 위험",
  "Above the 95% critical threshold": "95% 위험 임계값을 초과했습니다",
  "Usage is calculated by the server.": "사용량은 서버에서 계산됩니다.",
  "View buckets": "버킷 보기",
  "Status and values": "상태 및 값",
  "Built-in": "기본 제공",
  "Freshness and actions": "최신 상태 및 작업",
  "Select an object to inspect its details.":
    "세부 정보를 확인하려면 객체를 선택하세요.",
  "Object details": "객체 세부 정보",
  "Demo action completed.": "데모 작업이 완료되었습니다.",
  "Select an object to download.": "다운로드할 객체를 선택하세요.",
  "Empty and unavailable states": "비어 있음 및 사용 불가 상태",
  "No buckets yet": "아직 버킷이 없습니다",
  "Create a bucket to start storing objects.":
    "객체 저장을 시작하려면 버킷을 생성하세요.",
  "No matching objects": "일치하는 객체가 없습니다",
  "Try a different name or clear the search filter.":
    "다른 이름을 입력하거나 검색 필터를 지워 보세요.",
  "Metrics are unavailable": "지표를 사용할 수 없습니다",
  "Connect a Prometheus endpoint to view monitoring metrics.":
    "모니터링 지표를 보려면 Prometheus 엔드포인트를 연결하세요.",
  "Loading rows": "행 불러오는 중",
  "Command preview": "명령 미리보기",
  "Showing the first 1 MiB. Download the object to see the full file.":
    "처음 1 MiB만 표시됩니다. 전체 파일을 보려면 객체를 다운로드하세요.",
  "Showing first 500 rows": "처음 500개 행 표시 중",
  "Showing the first 100 columns. View Source or download the object to see all columns.":
    "처음 100개 열만 표시됩니다. 모든 열을 보려면 원본 보기를 선택하거나 객체를 다운로드하세요.",
  Rendered: "미리보기",
  "Wrap lines": "자동 줄바꿈",
  Row: "행",
  "CSV preview content": "CSV 미리보기 콘텐츠",
  "Markdown preview content": "Markdown 미리보기 콘텐츠",
  "Markdown rendering is unavailable for this content. Showing the source instead.":
    "이 콘텐츠는 Markdown으로 렌더링할 수 없습니다. 대신 원본을 표시합니다.",
  "Image: {alt}": "이미지: {alt}",
  Image: "이미지",
  Actions: "작업",
  "Select version": "버전 선택",
  "This version is a delete marker.": "이 버전은 삭제 마커입니다.",
  "You need s3:GetObject permission.": "s3:GetObject 권한이 필요합니다.",
  "You need s3:GetObjectVersion permission.":
    "s3:GetObjectVersion 권한이 필요합니다.",
  "Preview is not available for this file type.":
    "이 파일 형식에서는 미리보기를 사용할 수 없습니다.",
  "Object Lock is not enabled on this bucket.":
    "이 버킷에서는 객체 잠금이 활성화되어 있지 않습니다.",
  "You need s3:PutObjectLegalHold permission.":
    "s3:PutObjectLegalHold 권한이 필요합니다.",
  "You need s3:PutObjectRetention permission.":
    "s3:PutObjectRetention 권한이 필요합니다.",
  "Tags can only be changed on the current version.":
    "태그는 현재 버전에서만 변경할 수 있습니다.",
  "Versioning is not enabled on this bucket.":
    "이 버킷에서는 버전 관리가 활성화되어 있지 않습니다.",
  "Select one or more objects first.": "먼저 객체를 하나 이상 선택하세요.",
  "Select a single object first.": "먼저 단일 객체를 선택하세요.",
  "Select a file instead of a folder.": "폴더 대신 파일을 선택하세요.",
  "Select a folder to change anonymous access.":
    "익명 액세스를 변경할 폴더를 선택하세요.",
  "Open the current object to use this action.":
    "이 작업을 사용하려면 현재 객체를 여세요.",
  "This action requires a distributed server.":
    "이 작업에는 분산 서버가 필요합니다.",
  "You need s3:PutObjectTagging permission.":
    "s3:PutObjectTagging 권한이 필요합니다.",
  "You need admin:InspectData permission.":
    "admin:InspectData 권한이 필요합니다.",
  "You need permission to view object versions.":
    "객체 버전을 볼 수 있는 권한이 필요합니다.",
  "You need s3:DeleteObject permission.": "s3:DeleteObject 권한이 필요합니다.",
  "You need permission to change the bucket policy.":
    "버킷 정책을 변경할 수 있는 권한이 필요합니다.",
  "You need permission to read objects and bucket versioning.":
    "객체 및 버킷 버전 관리를 읽을 수 있는 권한이 필요합니다.",
  "You need s3:ListBucket permission.": "s3:ListBucket 권한이 필요합니다.",
  "You need permission to restore this version.":
    "이 버전을 복원할 수 있는 권한이 필요합니다.",
  "You need permission to select this version.":
    "이 버전을 선택할 수 있는 권한이 필요합니다.",
  "You need permission to delete object versions.":
    "객체 버전을 삭제할 수 있는 권한이 필요합니다.",
  "Exit rewind mode to refresh the object list.":
    "객체 목록을 새로고침하려면 시점 복원 모드를 종료하세요.",
  "There are no non-current versions to delete.":
    "삭제할 이전 버전이 없습니다.",
  "Invalid Endpoint": "잘못된 엔드포인트",
  Broker: "브로커",
  QOS: "QoS",
  "Client ID": "클라이언트 ID",
  "Client Secret": "클라이언트 시크릿",
  "Redirect URI": "리디렉션 URI",
  "Lookup Bind DN": "조회 바인드 DN",
  "Lookup Bind Password": "조회 바인드 비밀번호",
  "User DN Search Base": "사용자 DN 검색 기준",
  "User DN Search Filter": "사용자 DN 검색 필터",
  "Group Search Base DN": "그룹 검색 기준 DN",
  "Group Search Filter": "그룹 검색 필터",
  "Sign Out": "로그아웃",
  "Remove transfer": "전송 항목 제거",
  "Cancel transfer": "전송 취소",
  "This download has already started. Dismiss its transfer entry to start it again.":
    "이 다운로드는 이미 시작되었습니다. 다시 시작하려면 전송 항목을 닫으세요.",
  "Track or cancel this download in your browser's download manager.":
    "브라우저의 다운로드 관리자에서 이 다운로드를 추적하거나 취소하세요.",
  "For selections above 5 GiB or of unknown size, MCLI is recommended. This ZIP will stream without buffering in memory.":
    "5 GiB를 초과하거나 크기를 알 수 없는 항목에는 MCLI 사용을 권장합니다. 이 ZIP 파일은 메모리에 버퍼링하지 않고 스트리밍됩니다.",
  "Set lifecycle": "수명 주기 설정",
  "Set replication": "복제 설정",
  "Refresh buckets": "버킷 새로고침",
  "Close details": "세부 정보 닫기",
  "Copy share URL": "공유 URL 복사",
  "Select multiple versions": "여러 버전 선택",
  "Delete selected versions": "선택한 버전 삭제",
  "Delete non-current versions": "이전 버전 삭제",
  "Copy code": "코드 복사",
  "Delete group": "그룹 삭제",
  "Refresh list": "목록 새로고침",
  "Copy path": "경로 복사",
  "Delete user": "사용자 삭제",
  "Change password": "비밀번호 변경",
  "Copy {label}": "{label} 복사",
  "Add site": "사이트 추가",
  "Remove site": "사이트 제거",
  "Delete selected users": "선택한 사용자 삭제",
  "View All": "모두 보기",
  "Deployment ID:": "배포 ID:",
  "Request ID:": "요청 ID:",
  "Remote host:": "원격 호스트:",
  "User agent:": "사용자 에이전트:",
  "Backtrace:": "백트레이스:",
  "Time:": "시간:",
  "API:": "API:",
  "Not available": "사용할 수 없음",
  " and ": " 및 ",
  "'namespace' reflects current bucket/object list and 'access' reflects a journal of object operations, defaults to 'namespace'":
    "'namespace'는 현재 버킷/객체 목록을 반영하고 'access'는 객체 작업 저널을 반영합니다. 기본값은 'namespace'입니다.",
  "{compliance} lock protects Objects from write operations by all users, including the SILO root user.":
    "{compliance} 잠금은 SILO 루트 사용자를 포함한 모든 사용자의 쓰기 작업으로부터 객체를 보호합니다.",
  "{count} days": {
    other: "{count}일",
  },
  "{count} Entities Found": "{count}개 엔티티를 찾았습니다",
  "{count} Entity Found": "{count}개 엔티티를 찾았습니다",
  "{count} Version": "{count}개 버전",
  "{count} version, {size}": "{count}개 버전, {size}",
  "{count} versions": {
    other: "{count}개 버전",
  },
  "{count} Versions": {
    other: "{count}개 버전",
  },
  "{count} versions, {size}": "{count}개 버전, {size}",
  "{custom} policy can be written to define which accounts are authorized to access this Bucket":
    "이 버킷에 액세스할 수 있는 계정을 정의하도록 {custom} 정책을 작성할 수 있습니다",
  "{entity} not available": "{entity}을(를) 사용할 수 없습니다",
  "{entity} will be available until:": "{entity} 만료 일시:",
  "{excludeFolders} options will not be available if this option is enabled.":
    "이 옵션을 활성화하면 {excludeFolders} 옵션을 사용할 수 없습니다.",
  "{file} - Versions": "{file} - 버전",
  "{governance} lock protects Objects from write operations by non-privileged users.":
    "{governance} 잠금은 권한이 없는 사용자의 쓰기 작업으로부터 객체를 보호합니다.",
  "{label} copied to clipboard": "{label}이(가) 클립보드에 복사되었습니다",
  "{minio} is a registered trademark of MinIO, Inc. {silo} is not a MinIO, Inc. product, and is not affiliated with, sponsored by, or endorsed by MinIO, Inc.":
    "{minio}는 MinIO, Inc.의 등록 상표입니다. {silo}는 MinIO, Inc.의 제품이 아니며 MinIO, Inc.와 제휴, 후원 또는 보증 관계가 없습니다.",
  "{object} Versions": "{object} 버전",
  "{objectLocking} prevents objects from being deleted. Required to support retention and legal hold. Can only be enabled at bucket creation.":
    "{objectLocking}은 객체가 삭제되지 않도록 방지합니다. 보존 및 법적 보존을 지원하려면 필요하며, 버킷 생성 시에만 활성화할 수 있습니다.",
  "{private} policy limits access to credentialled accounts with appropriate permissions":
    "{private} 정책은 적절한 권한과 자격 증명을 보유한 계정으로 액세스를 제한합니다",
  "{provider} - Add Tier Configuration": "{provider} - 계층 구성 추가",
  "{public} policy anyone will be able to upload, download and delete files from this Bucket once logged in":
    "{public} 정책을 사용하면 로그인한 누구나 이 버킷에서 파일을 업로드, 다운로드 및 삭제할 수 있습니다",
  "{quota} limits the amount of data in the bucket.":
    "{quota}은 버킷에 저장할 수 있는 데이터 양을 제한합니다.",
  "{retention} imposes rules to prevent object deletion for a period of time. Versioning must be enabled in order to set bucket retention policies.":
    "{retention}은 일정 기간 동안 객체 삭제를 방지하는 규칙을 적용합니다. 버킷 보존 정책을 설정하려면 버전 관리가 활성화되어 있어야 합니다.",
  "{service} which is {status}": "{service} (상태: {status})",
  "{silo} is an independently maintained continuation of the {minio} object storage project, carried forward by the {pigsty} community since 2026. Its {code} {incorporates} {upstream}, and the complete work remains licensed under the {agpl}.":
    "{silo}는 2026년부터 {pigsty} 커뮤니티가 독립적으로 유지보수·계승하는 {minio} 객체 스토리지 프로젝트입니다. {code}에는 {upstream}가 {incorporates}되어 있으며, 전체 저작물은 {agpl} 라이선스하에 제공됩니다.",
  "{target} Event Destination": "{target} 이벤트 대상",
  "{time} ago": "{time} 전",
  "{type}: {name} not found.": "{type}: {name}을(를) 찾을 수 없습니다.",
  "{versioning} allows to keep multiple versions of the same object under the same key.":
    "{versioning}을 사용하면 동일한 키 아래에 같은 객체의 여러 버전을 유지할 수 있습니다.",
  "* Warning: With Public access anyone will be able to upload, download and delete files from this Bucket *":
    "* 경고: 공개 액세스 설정 시 누구나 이 버킷에서 파일을 업로드, 다운로드 및 삭제할 수 있습니다 *",
  "# Associated Access Keys": "# 연결된 액세스 키",
  "© 2026 Ruohang Feng / PGSTY and the SILO contributors.":
    "© 2026 Ruohang Feng / PGSTY 및 SILO 기여자 일동.",
  "<Day>": "<일>",
  "<Month>": "<월>",
  "<Year>": "<년>",
  "A bucket can only be deleted if it's empty.":
    "비어 있는 버킷만 삭제할 수 있습니다.",
  "A group can have one attached IAM policy, where all users with membership in that group inherit that policy. Groups support more simplified management of user permissions on the SILO Tenant.":
    "그룹에는 하나의 IAM 정책을 연결할 수 있으며, 해당 그룹에 속한 모든 사용자가 그 정책을 상속합니다. 그룹을 사용하면 SILO 테넌트에서 사용자 권한을 보다 간편하게 관리할 수 있습니다.",
  "A network error occurred.": "네트워크 오류가 발생했습니다.",
  "A new {entity} has been created with the following details:":
    "다음 세부 정보로 새 {entity}이(가) 생성되었습니다:",
  "A SILO user consists of a unique access key (username) and corresponding secret key (password). Clients must authenticate their identity by specifying both a valid access key (username) and the corresponding secret key (password) of an existing SILO user.":
    "SILO 사용자는 고유한 액세스 키(사용자 이름)와 이에 대응하는 비밀 키(비밀번호)로 구성됩니다. 클라이언트는 기존 SILO 사용자의 유효한 액세스 키(사용자 이름)와 해당 비밀 키(비밀번호)를 모두 지정하여 ID를 인증해야 합니다.",
  "A user can be a member of multiple groups.":
    "사용자는 여러 그룹에 속할 수 있습니다.",
  "About Site Replication": "사이트 복제 정보",
  Access: "액세스",
  "Access Audit": "액세스 감사",
  "Access Key": "액세스 키",
  "Access Key and Secret Key should be same on the new site/endpoint.":
    "새 사이트/엔드포인트의 액세스 키와 비밀 키는 동일해야 합니다.",
  "Access Key Policy": "액세스 키 정책",
  "Access Key details - {name}": "액세스 키 세부 정보 - {name}",
  "Access keys deleted successfully.": "액세스 키가 삭제되었습니다.",
  "Access Keys deleted successfully.": "액세스 키가 삭제되었습니다.",
  "Access Keys inherit the policies explicitly attached to the parent user, and the policies attached to each group in which the parent user has membership.":
    "액세스 키는 상위 사용자에 명시적으로 연결된 정책과 상위 사용자가 속한 각 그룹에 연결된 정책을 상속합니다.",
  "Access Keys support programmatic access by applications. You cannot use a Access Key to log into the SILO Console.":
    "액세스 키는 애플리케이션의 프로그래밍 방식 액세스를 지원합니다. 액세스 키로는 SILO 콘솔에 로그인할 수 없습니다.",
  "Access Policy": "액세스 정책",
  "Access Policy:": "액세스 정책:",
  "Access Rule added successfully": "액세스 규칙이 추가되었습니다",
  "Access Rules": "액세스 규칙",
  "AccessKey is required": "액세스 키는 필수입니다",
  "Account Key": "계정 키",
  "Account Name": "계정 이름",
  Active: "활성",
  "Active for": "유효 기간",
  'AD/LDAP server address e.g. "myldapserver.com:636"':
    'AD/LDAP 서버 주소 (예: "myldapserver.com:636")',
  "Add a Row": "행 추가",
  "Add Access Rule": "액세스 규칙 추가",
  "Add Anonymous Access Rule": "익명 액세스 규칙 추가",
  "Add Bucket Replication Rule - {bucket}": "버킷 복제 규칙 추가 - {bucket}",
  "Add Event Destination": "이벤트 대상 추가",
  "Add key": "키 추가",
  "Add Lifecycle Rule": "수명 주기 규칙 추가",
  "Add Members": "구성원 추가",
  "Add New Tag": "새 태그 추가",
  "Add New Tag ": "새 태그 추가",
  "Add new Webhook": "새 Webhook 추가",
  "Add Replication Rule": "복제 규칙 추가",
  "Add Replication Site": "복제 사이트 추가",
  "Add Replication Sites": "복제 사이트 추가",
  "Add Sites": "사이트 추가",
  "Add Sites for Replication": "복제용 사이트 추가",
  "Add tag": "태그 추가",
  "Add Tier": "계층 추가",
  "Add to Group": "그룹에 추가",
  "Add to Groups": "그룹에 추가",
  "Add Users to Group": "그룹에 사용자 추가",
  "add users to groups": "그룹에 사용자 추가",
  "Adding groups lets you assign IAM policies to multiple users at once.":
    "그룹을 추가하면 여러 사용자에게 IAM 정책을 한 번에 할당할 수 있습니다.",
  Address: "주소",
  After: "경과 후",
  All: "전체",
  "All Log Types": "모든 로그 유형",
  "All Nodes": "모든 노드",
  "All sites must be using the same external IDP(s) if any.":
    "외부 IDP를 사용하는 경우 모든 사이트가 동일한 외부 IDP를 사용해야 합니다.",
  "All sites must have the same deployment credentials (i.e. MINIO_ROOT_USER, MINIO_ROOT_PASSWORD).":
    "모든 사이트는 동일한 배포 자격 증명(MINIO_ROOT_USER, MINIO_ROOT_PASSWORD)을 가져야 합니다.",
  "All User Agents": "모든 사용자 에이전트",
  "Amazon Resource Name": "Amazon 리소스 이름(ARN)",
  "AMQP exchange type": "AMQP Exchange 유형",
  "AMQP server endpoint e.g. `amqp://myuser:mypassword@localhost:5672`":
    "AMQP 서버 엔드포인트 (예: `amqp://myuser:mypassword@localhost:5672`)",
  "An error occurred": "오류가 발생했습니다",
  "An error occurred while getting the Health Report file.":
    "상태 보고서 파일을 가져오는 중 오류가 발생했습니다.",
  "An error occurred while uploading the file.":
    "파일을 업로드하는 중 오류가 발생했습니다.",
  "An error occurred while uploading the files.":
    "파일을 업로드하는 중 오류가 발생했습니다.",
  "An unknown error occurred. Please refer to Console logs to get more information.":
    "알 수 없는 오류가 발생했습니다. 자세한 내용은 콘솔 로그를 참조하세요.",
  Anonymous: "익명",
  "Anonymous Access": "익명 액세스",
  "API Name": "API 이름",
  "API Requests": "API 요청",
  Application: "애플리케이션",
  "apply policies to Groups": "그룹에 정책 적용",
  April: "4월",
  "Are you sure you want to continue?": "계속하시겠습니까?",
  "Are you sure you want to delete Access Key {name}?":
    "액세스 키 {name}을(를) 삭제하시겠습니까?",
  "Are you sure you want to delete all the non-current versions for: {object}?":
    "{object}의 모든 이전 버전을 삭제하시겠습니까?",
  "Are you sure you want to delete bucket {bucket}?":
    "버킷 {bucket}을(를) 삭제하시겠습니까?",
  "Are you sure you want to delete IDP {name} configuration?":
    "IDP {name} 구성을 삭제하시겠습니까?",
  "Are you sure you want to delete policy {name}?":
    "정책 {name}을(를) 삭제하시겠습니까?",
  "Are you sure you want to delete replication rule {rule}?":
    "복제 규칙 {rule}을(를) 삭제하시겠습니까?",
  "Are you sure you want to delete the {rule} rule?":
    "{rule} 규칙을 삭제하시겠습니까?",
  "Are you sure you want to delete the Configured Endpoint {name}?":
    "구성된 엔드포인트 {name}을(를) 삭제하시겠습니까?",
  "Are you sure you want to delete the event destination ?":
    "이벤트 대상을 삭제하시겠습니까?",
  "Are you sure you want to delete the following {count} groups?":
    "다음 {count}개 그룹을 삭제하시겠습니까?",
  "Are you sure you want to delete the following {count} users?":
    "다음 {count}명의 사용자를 삭제하시겠습니까?",
  "Are you sure you want to delete the following group?":
    "다음 그룹을 삭제하시겠습니까?",
  "Are you sure you want to delete the following user?":
    "다음 사용자를 삭제하시겠습니까?",
  "Are you sure you want to delete the selected {count} Access Keys?":
    "선택한 {count}개의 액세스 키를 삭제하시겠습니까?",
  "Are you sure you want to delete the selected {count} objects?":
    "선택한 {count}개의 객체를 삭제하시겠습니까?",
  "Are you sure you want to delete the selected {count} versions for {object}?":
    "{object}의 선택한 {count}개 버전을 삭제하시겠습니까?",
  "Are you sure you want to delete the tag {tag} ?":
    "태그 {tag}을(를) 삭제하시겠습니까?",
  "Are you sure you want to delete the tag {tag}?":
    "태그 {tag}을(를) 삭제하시겠습니까?",
  "Are you sure you want to delete the tier {name}?":
    "계층 {name}을(를) 삭제하시겠습니까?",
  "Are you sure you want to delete this access rule?":
    "이 액세스 규칙을 삭제하시겠습니까?",
  "Are you sure you want to delete this event?":
    "이 이벤트를 삭제하시겠습니까?",
  "Are you sure you want to delete:": "다음을 삭제하시겠습니까:",
  "Are you sure you want to remove all the replication sites?.":
    "모든 복제 사이트를 제거하시겠습니까?",
  "Are you sure you want to remove the replication site: {name}?":
    "복제 사이트 {name}을(를) 제거하시겠습니까?",
  "Are you sure you want to remove the selected replication rules for bucket {bucket}?":
    "버킷 {bucket}에서 선택한 복제 규칙을 제거하시겠습니까?",
  "Are you sure you want to reset the Default {name}?":
    "기본 {name}을(를) 초기화하시겠습니까?",
  "Are you sure you want to restore {object} with Version ID: {version}?":
    "버전 ID {version}의 {object}을(를) 복원하시겠습니까?",
  "Are you sure you want to restore these configurations to default values?":
    "이 구성들을 기본값으로 복원하시겠습니까?",
  "Assign Access Policies": "액세스 정책 할당",
  "Assign Custom Credentials": "사용자 지정 자격 증명 할당",
  "Assign Custom IAM Policies for Group": "그룹에 사용자 지정 IAM 정책 할당",
  "Assign groups": "그룹 할당",
  "Assign Groups": "그룹 할당",
  "assign policies": "정책 할당",
  "assign Policies": "정책 할당",
  "Assign Policies": "정책 할당",
  "Assign Policy": "정책 할당",
  "Assign Users": "사용자 할당",
  Asynchronous: "비동기",
  "Audit Kafka": "감사 Kafka",
  "Audit Webhook": "감사 Webhook",
  August: "8월",
  "Auth Token": "인증 토큰",
  "Auto delete queue when set to 'on', when there are no consumers":
    "'on'으로 설정하면 컨슈머가 없을 때 큐를 자동으로 삭제합니다",
  "Auto Deleted": "자동 삭제",
  "Available Capacity": "사용 가능한 용량",
  Back: "뒤로",
  Backend: "백엔드",
  Bandwidth: "대역폭",
  "Enter a non-negative bandwidth below 8 PiB/s, with at most two decimals (0 means unlimited).":
    "8 PiB/s 미만의 음이 아닌 대역폭을 소수점 이하 둘째 자리까지 입력하세요(0은 무제한).",
  "Bitrot Scan": "비트 로트 스캔",
  Brokers: "브로커",
  "Browse Bucket": "버킷 탐색",
  Bucket: "버킷",
  "Bucket Assignments": "버킷 매핑",
  "Bucket Encryption configuration": "버킷 암호화 구성",
  "Bucket lifecycle (ILM) configuration": "버킷 수명 주기(ILM) 구성",
  "Bucket Name": "버킷 이름",
  "Bucket names can consist only of lowercase letters, numbers, dots (.), and hyphens (-).":
    "버킷 이름은 영문 소문자, 숫자, 마침표(.) 및 하이픈(-)으로만 구성할 수 있습니다.",
  "Bucket names must be between 3 (min) and 63 (max) characters long.":
    "버킷 이름은 3자(최소) 이상 63자(최대) 이하여야 합니다.",
  "Bucket names must be unique within a partition.":
    "버킷 이름은 파티션 내에서 고유해야 합니다.",
  "Bucket names must not be formatted as an IP address (for example, 192.168.5.4).":
    "버킷 이름은 IP 주소 형식(예: 192.168.5.4)일 수 없습니다.",
  "Bucket names must not contain two adjacent periods, or a period adjacent to a hyphen.":
    "버킷 이름에는 연속된 마침표 두 개 또는 하이픈과 인접한 마침표를 포함할 수 없습니다.",
  "Bucket names must not end with the suffix -s3alias. This suffix is reserved for access point alias names.":
    "버킷 이름은 -s3alias 접미사로 끝날 수 없습니다. 이 접미사는 액세스 포인트 별칭 이름용으로 예약되어 있습니다.",
  "Bucket names must not start with the prefix xn--.":
    "버킷 이름은 xn-- 접두사로 시작할 수 없습니다.",
  "Bucket notification configuration": "버킷 알림 구성",
  "bucket notifications": "버킷 알림",
  "Bucket Object-Lock configurations": "버킷 객체 잠금(Object-Lock) 구성",
  "Bucket Policies": "버킷 정책",
  "Bucket Replication Configuration": "버킷 복제 구성",
  "Bucket Tags": "버킷 태그",
  "bucket-default": "버킷 기본값",
  "Buckets Results": "버킷별 결과",
  "Buckets:": "버킷:",
  "Bypass Governance Mode": "거버넌스 모드 우회",
  Bytes: "바이트",
  "Calls to Trace": "추적할 호출",
  Cancelled: "취소됨",
  "Cannot delete currently logged in user":
    "현재 로그인한 사용자는 삭제할 수 없습니다",
  "Cannot delete currently logged in user {user}":
    "현재 로그인한 사용자 {user}은(는) 삭제할 수 없습니다",
  "Cert Authority": "인증 기관(CA)",
  "Change Access Policy": "액세스 정책 변경",
  "Change Legal Hold rules for this File": "이 파일의 법적 보존 규칙 변경",
  "Change Password": "비밀번호 변경",
  "Change Password for {user}": "{user}의 비밀번호 변경",
  "Change password for: {user}": "비밀번호 변경 대상: {user}",
  "Change Retention rules for this File": "이 파일의 보존 규칙 변경",
  "Change Tags for this File": "이 파일의 태그 변경",
  "Change User Password": "사용자 비밀번호 변경",
  "Changes to Bucket features such as": "다음과 같은 버킷 기능 변경 사항",
  "Choose or create a new path": "기존 경로를 선택하거나 새 경로를 만드세요",
  "Claim from which SILO will read the policy or role to use":
    "SILO가 사용할 정책 또는 역할을 읽어올 클레임",
  "Claim Name": "클레임 이름",
  "Claim Prefix": "클레임 접두사",
  "Claim User Info": "UserInfo 클레임",
  Clear: "지우기",
  "Click on a user to view the full listing of associated Access Keys. All Access Keys associated with a user will be deleted along with the user.":
    "사용자를 클릭하면 연결된 액세스 키 전체 목록을 볼 수 있습니다. 사용자와 연결된 모든 액세스 키는 사용자 삭제 시 함께 삭제됩니다.",
  client: "클라이언트",
  "Client Auth determines the Kafka server's policy for TLS client authorization":
    "Client Auth는 TLS 클라이언트 권한 부여에 대한 Kafka 서버의 정책을 결정합니다",
  "Client Cert": "클라이언트 인증서",
  "Client cert for mTLS authentication": "mTLS 인증용 클라이언트 인증서",
  "Client cert for NATS mTLS auth": "NATS mTLS 인증용 클라이언트 인증서",
  "Client Cert Key": "클라이언트 인증서 키",
  "Client cert key for mTLS authentication":
    "mTLS 인증용 클라이언트 인증서 키",
  "Client cert key for NATS mTLS authorization":
    "NATS mTLS 권한 부여용 클라이언트 인증서 키",
  "Client ID is required": "클라이언트 ID는 필수입니다",
  "Client Key": "클라이언트 키",
  "Client ping commands interval in s,m,h,d. Disabled by default":
    "클라이언트 ping 명령 간격(단위: s, m, h, d). 기본값은 비활성화입니다",
  "Client Secret is required": "클라이언트 시크릿은 필수입니다",
  "Client Secret must be re-entered to change OpenID configurations":
    "OpenID 구성을 변경하려면 클라이언트 시크릿을 다시 입력해야 합니다",
  "client TLS cert": "클라이언트 TLS 인증서",
  "client TLS key": "클라이언트 TLS 키",
  "ClientAuth determines the Kafka server's policy for TLS client authorization":
    "ClientAuth는 TLS 클라이언트 권한 부여에 대한 Kafka 서버의 정책을 결정합니다",
  "Cluster Health Report will be generated, you will be able to download the JSON File.":
    "클러스터 상태 보고서가 생성되며 완료 후 JSON 파일을 다운로드할 수 있습니다.",
  code: "코드",
  "Comma separated list of Kafka broker addresses":
    "쉼표로 구분된 Kafka 브로커 주소 목록",
  Comment: "설명",
  Comments: "설명",
  Compliance: "규정 준수",
  Compression: "압축",
  "Concurrent:": "동시 작업:",
  Config: "구성",
  "Config Name is required": "구성 이름은 필수입니다",
  "Config URL": "구성 URL",
  "Config URL for identity provider configuration": "ID 공급자 구성용 구성 URL",
  "Config URL is required": "구성 URL은 필수입니다",
  "Configuration cannot be disabled / enabled in this module as LDAP environment variables are set for this SILO instance.":
    "이 SILO 인스턴스에 LDAP 환경 변수가 설정되어 있어 이 모듈에서 구성을 활성화/비활성화할 수 없습니다.",
  "Configuration cannot be disabled / enabled in this module as OpenID environment variables are set for this SILO instance.":
    "이 SILO 인스턴스에 OpenID 환경 변수가 설정되어 있어 이 모듈에서 구성을 활성화/비활성화할 수 없습니다.",
  "Configuration cannot be edited in this module as LDAP environment variables are set for this SILO instance.":
    "이 SILO 인스턴스에 LDAP 환경 변수가 설정되어 있어 이 모듈에서 구성을 편집할 수 없습니다.",
  "Configuration cannot be edited in this module as OpenID environment variables are set for this SILO instance.":
    "이 SILO 인스턴스에 OpenID 환경 변수가 설정되어 있어 이 모듈에서 구성을 편집할 수 없습니다.",
  "Configuration saved successfully": "구성이 저장되었습니다",
  "Configure a {remoteTier} to receive transitioned Objects":
    "전환된 객체를 수신할 {remoteTier}을(를) 구성하세요",
  "Configure Bucket": "버킷 구성",
  "Configuring an external IDP enables Single-Sign On workflows, where applications authenticate against the external IDP before accessing SILO.":
    "외부 IDP를 구성하면 애플리케이션이 SILO에 액세스하기 전에 외부 IDP로 인증하는 통합 인증(SSO) 워크플로를 사용할 수 있습니다.",
  "Confirm Dialogs": "확인 대화상자",
  "connected server": "연결된 서버",
  "Connection String": "연결 문자열",
  "Console Credentials": "콘솔 자격 증명",
  "Console LICENSE": "콘솔 LICENSE",
  "Console portions © Georg Mangold and contributors.":
    "콘솔 일부 © Georg Mangold 및 기여자 일동.",
  "Console predecessor": "콘솔 이전 프로젝트",
  "Copy to Clipboard": "클립보드에 복사",
  Copyright: "저작권",
  "Coredns Path": "CoreDNS 경로",
  "Cors Allow Origin": "CORS 허용 원본",
  "Could not process drag and drop.": "끌어서 놓기를 처리할 수 없습니다.",
  "CPU Info": "CPU 정보",
  "Create {idpType} configuration": "{idpType} 구성 생성",
  "create a bucket": "버킷 생성",
  "Create a new cryptographic key in the Key Management Service server connected to SILO.":
    "SILO에 연결된 키 관리 서비스(KMS) 서버에 새 암호화 키를 생성합니다.",
  "create a new path": "새 경로 생성",
  "create a Policy": "정책 생성",
  "Create access key": "액세스 키 생성",
  "Create Access Key": "액세스 키 생성",
  "Create Access Key for {user}": "{user}의 액세스 키 생성",
  "Create Access Keys": "액세스 키 생성",
  "Create Configuration": "구성 생성",
  "Create Configurations": "구성 생성",
  "Create Group": "그룹 생성",
  "Create Key": "키 생성",
  "Create new path": "새 경로 생성",
  "Create OpenID Configuration": "OpenID 구성 생성",
  "Create Policies": "정책 생성",
  "Create Policy": "정책 생성",
  "Create Rules": "규칙 생성",
  "Create Tier": "계층 생성",
  "Create User": "사용자 생성",
  "create users": "사용자 생성",
  "Create Users": "사용자 생성",
  "Created At": "생성 일시",
  "Created By": "생성자",
  "Creation and deletion of all IAM users, groups, policies and their mappings to users or groups":
    "모든 IAM 사용자, 그룹, 정책 및 사용자/그룹 매핑의 생성 및 삭제",
  "Creation and deletion of buckets and objects": "버킷 및 객체의 생성 및 삭제",
  "Creation and deletion of service accounts (except those owned by the root user)":
    "서비스 계정의 생성 및 삭제(루트 사용자 소유 제외)",
  "Creation of STS credentials": "STS 자격 증명 생성",
  Credentials: "자격 증명",
  current: "현재",
  Current: "현재",
  "Current Endpoint:": "현재 엔드포인트:",
  "Current Password": "현재 비밀번호",
  "Current Path:": "현재 경로:",
  "Current Policy": "현재 정책",
  "Current Status": "현재 상태",
  "Current Status:": "현재 상태:",
  "Current Tags:": "현재 태그:",
  "Current User Policy - edit the JSON to remove permissions for this Access Key":
    "현재 사용자 정책 - 이 액세스 키에서 권한을 제거하려면 JSON을 편집하세요",
  "Current Version": "현재 버전",
  "CURRENT VERSION": "현재 버전",
  "Currently Configured Endpoints": "현재 구성된 엔드포인트",
  custom: "사용자 지정",
  Custom: "사용자 지정",
  Cycle: "주기",
  Database: "데이터베이스",
  Date: "날짜",
  day: "일",
  days: {
    other: "일",
  },
  Days: "일",
  "DB table name to store/update events, table is auto-created":
    "이벤트를 저장/업데이트할 DB 테이블 이름(테이블은 자동 생성됨)",
  December: "12월",
  Default: "기본값",
  "Default Key ID:": "기본 키 ID:",
  "Define which actions are permitted on a specified resource.":
    "지정된 리소스에 대해 허용되는 작업을 정의합니다.",
  "Delay Multiplier": "지연 배수",
  "DELETE - Object Deleted": "DELETE - 객체 삭제됨",
  "Delete {name}": "{name} 삭제",
  "Delete Access Key": "액세스 키 삭제",
  "Delete Access Keys": "액세스 키 삭제",
  "Delete All": "모두 삭제",
  "Delete All Versions": "모든 버전 삭제",
  "Delete Anonymous Access Rule": "익명 액세스 규칙 삭제",
  "Delete Bucket": "버킷 삭제",
  "Delete Configuration": "구성 삭제",
  "Delete Endpoint": "엔드포인트 삭제",
  "Delete Event": "이벤트 삭제",
  "Delete Group": "그룹 삭제",
  "delete Groups": "그룹 삭제",
  "Delete Groups": "그룹 삭제",
  "Delete Lifecycle Rule": "수명 주기 규칙 삭제",
  "Delete Marker": "삭제 마커",
  "Delete Non-Current versions": "이전 버전 삭제",
  "Delete Object": "객체 삭제",
  "Delete Objects": "객체 삭제",
  "delete Policies": "정책 삭제",
  "Delete Policy": "정책 삭제",
  "Delete Replication Rule": "복제 규칙 삭제",
  "Delete Replication Site": "복제 사이트 삭제",
  "Delete Selected": "선택 항목 삭제",
  "Delete Selected Files": "선택한 파일 삭제",
  "Delete Selected Replication Rules": "선택한 복제 규칙 삭제",
  "Delete Selected Versions": "선택한 버전 삭제",
  "Delete Site": "사이트 삭제",
  "Delete Tag": "태그 삭제",
  "Delete Tier": "계층 삭제",
  "delete user": "사용자 삭제",
  "Delete User": "사용자 삭제",
  "delete users": "사용자 삭제",
  "Delete Users": "사용자 삭제",
  "Delete version": "버전 삭제",
  "Delete Webhook": "Webhook 삭제",
  Deleted: "삭제됨",
  DELETED: "삭제됨",
  Deletes: "삭제",
  "Delivery Mode": "전달 모드",
  Description: "설명",
  Destination: "대상",
  "Detailed Results:": "상세 결과:",
  Disable: "비활성화",
  "Disable LDAP": "LDAP 비활성화",
  "Disable SSL certificate verification ": "SSL 인증서 검증 비활성화",
  "disable users": "사용자 비활성화",
  Disabled: "비활성화됨",
  "Display Name": "표시 이름",
  "Display Object Versions": "객체 버전 표시",
  "Display only Errors": "오류만 표시",
  "Display Versions for this file": "이 파일의 버전 표시",
  "No object versions are available": "사용 가능한 객체 버전이 없습니다",
  "Distributed Mode": "분산 모드",
  "DN (Distinguished Name) for LDAP read-only service account used to perform DN and group lookups":
    "DN 및 그룹 조회를 수행하는 데 사용되는 LDAP 읽기 전용 서비스 계정의 DN(고유 이름)",
  documentation: "문서",
  Done: "완료",
  "Download all access credentials": "모든 액세스 자격 증명 다운로드",
  "Download all access credentials to a JSON file. NOTE: This file is not formatted for import using mc alias import. If you plan to import this alias from the file, please use the Download for Import button. ":
    "모든 액세스 자격 증명을 JSON 파일로 다운로드합니다. 참고: 이 파일은 mc alias import로 가져오는 형식과 다릅니다. 파일에서 이 별칭을 가져오려면 '가져오기용 다운로드' 버튼을 사용하세요.",
  "Download as CSV": "CSV로 다운로드",
  "Download as PNG": "PNG로 다운로드",
  "Download credentials in a JSON file formatted for import using mc alias import. This will only include the default login credentials.":
    "mc alias import로 가져올 수 있는 형식의 JSON 파일로 자격 증명을 다운로드합니다. 여기에는 기본 로그인 자격 증명만 포함됩니다.",
  "Download File": "파일 다운로드",
  "Download for import": "가져오기용 다운로드",
  "Download JSON": "JSON 다운로드",
  "Download of multiple files failed.": "여러 파일 다운로드에 실패했습니다.",
  "Download Results": "다운로드 결과",
  "Download Selected": "선택 항목 다운로드",
  "Download selected objects as Zip. Any Deleted objects in the selection would be skipped from download.":
    "선택한 객체를 Zip으로 다운로드합니다. 선택한 항목 중 삭제된 객체는 다운로드에서 건너뜁니다.",
  "Download this Object": "이 객체 다운로드",
  "Download this version": "이 버전 다운로드",
  "Download widget data": "위젯 데이터 다운로드",
  "Downloads / Uploads": "다운로드 / 업로드",
  "Drives Partitions Info": "드라이브 파티션 정보",
  "Drives:": "드라이브:",
  "DSN String": "DSN 문자열",
  Durable: "지속성",
  Duration: "기간",
  "During the speed test all your production traffic will be temporarily suspended.":
    "속도 테스트 중에는 모든 운영 트래픽이 일시적으로 중단됩니다.",
  "e.g. 503": "예: 503",
  "e.g. FunctionName2055": "예: FunctionName2055",
  "e.g. Method 2056": "예: Method 2056",
  "e.g. my-bucket/my-prefix/*": "예: my-bucket/my-prefix/*",
  "e.g. us-west-rack-2": "예: us-west-rack-2",
  "Each user can access only those resources and operations which are explicitly granted by the built-in role. SILO denies access to any other resource or action by default.":
    "각 사용자는 기본 제공 역할에 의해 명시적으로 부여된 리소스 및 작업에만 액세스할 수 있습니다. SILO는 기본적으로 다른 모든 리소스나 작업에 대한 액세스를 거부합니다.",
  Edit: "편집",
  "edit a Policy": "정책 편집",
  "Edit Anonymous Access Rule for {target}": "{target}의 익명 액세스 규칙 편집",
  "Edit Audit Webhook": "감사 Webhook 편집",
  "Edit Bucket Replication": "버킷 복제 편집",
  "Edit Configuration": "구성 편집",
  "Edit details of - {name}": "세부 정보 편집 - {name}",
  "Edit Endpoint": "엔드포인트 편집",
  "edit Group membership": "그룹 구성원 편집",
  "Edit Lifecycle Configuration": "수명 주기 구성 편집",
  "Edit Logger Webhook": "로거 Webhook 편집",
  "Edit Members": "구성원 편집",
  "Edit Replication Endpoint": "복제 엔드포인트 편집",
  "Edit Tags": "태그 편집",
  "Edit the Default Audit Webhook": "기본 감사 Webhook 편집",
  "Edit the Default Logger Webhook": "기본 로거 Webhook 편집",
  "Edit Webhook": "Webhook 편집",
  "Effect:": "효과:",
  "Elasticsearch index to store/update events, index is auto-created":
    "이벤트를 저장/업데이트할 Elasticsearch 인덱스(인덱스는 자동 생성됨)",
  "Elasticsearch server's address, with optional authentication info":
    "Elasticsearch 서버 주소(선택적 인증 정보 포함)",
  Enable: "활성화",
  "Enable audit_kafka target": "audit_kafka 대상 활성화",
  "Enable Bucket Encryption": "버킷 암호화 활성화",
  "Enable Bucket Quota": "버킷 할당량 활성화",
  "Enable LDAP": "LDAP 활성화",
  "enable or disable Groups": "그룹 활성화 또는 비활성화",
  "enable or disable users": "사용자 활성화 또는 비활성화",
  "Enable SASL (Simple Authentication and Security Layer) authentication":
    "SASL(단순 인증 및 보안 계층) 인증 활성화",
  "Enable TLS (Transport Layer Security)": "TLS(전송 계층 보안) 활성화",
  "enable users": "사용자 활성화",
  "Enable your preferred options to get filtered records.":
    "원하는 옵션을 활성화하여 필터링된 레코드를 조회하세요.",
  Enabled: "활성화됨",
  Encrypt: "암호화",
  "Encryption Key": "암호화 키",
  "Encryption Type": "암호화 유형",
  "Encryption:": "암호화:",
  "End Time:": "종료 시간:",
  Endpoint: "엔드포인트",
  endpoints: "엔드포인트",
  Endpoints: "엔드포인트",
  "Enter '/' to apply the rule to all prefixes and objects at the bucket root. Do not include the wildcard asterisk '*' as part of the prefix *unless* it is an explicit part of the prefix name. The Console automatically appends an asterisk to the appropriate sections of the resulting IAM policy.":
    "버킷 루트의 모든 접두사와 객체에 규칙을 적용하려면 '/'를 입력하세요. 접두사 이름의 명시적 일부가 *아닌 한* 접두사에 와일드카드 별표('*')를 포함하지 마세요. 콘솔이 생성되는 IAM 정책의 적절한 위치에 별표를 자동으로 추가합니다.",
  "Enter a comment": "설명을 입력하세요",
  "Enter a description": "설명을 입력하세요",
  "Enter a Mime Type": "MIME 유형을 입력하세요",
  "Enter a name": "이름을 입력하세요",
  "Enter Access Key": "액세스 키를 입력하세요",
  "Enter Account Key": "계정 키를 입력하세요",
  "Enter Account Name": "계정 이름을 입력하세요",
  "Enter Address": "주소를 입력하세요",
  "Enter allowed origin e.g. https://example.com":
    "허용된 원본 입력 (예: https://example.com)",
  "Enter an Extension": "확장자를 입력하세요",
  "Enter Auth Token": "인증 토큰을 입력하세요",
  "Enter auth_token": "auth_token을 입력하세요",
  "Enter Brokers": "브로커를 입력하세요",
  "Enter Bucket": "버킷을 입력하세요",
  "Enter Cert Authority": "인증 기관(CA)을 입력하세요",
  "Enter Claim Name": "클레임 이름을 입력하세요",
  "Enter Claim Prefix": "클레임 접두사를 입력하세요",
  "Enter Client Cert": "클라이언트 인증서를 입력하세요",
  "Enter Client Cert Key": "클라이언트 인증서 키를 입력하세요",
  "Enter Client ID": "클라이언트 ID를 입력하세요",
  "Enter Client Key": "클라이언트 키를 입력하세요",
  "Enter Client Secret": "클라이언트 시크릿을 입력하세요",
  "Enter Coredns Path": "CoreDNS 경로를 입력하세요",
  "Enter custom notes if any": "필요한 경우 사용자 지정 메모를 입력하세요",
  "Enter Cycle": "주기를 입력하세요",
  "Enter DB Name": "DB 이름을 입력하세요",
  "Enter Delay": "지연 시간을 입력하세요",
  "Enter Delivery Mode": "전달 모드를 입력하세요",
  "Enter Destination Identifier": "대상 식별자를 입력하세요",
  "Enter Display Name": "표시 이름을 입력하세요",
  "Enter DSN String": "DSN 문자열을 입력하세요",
  "Enter Endpoint": "엔드포인트를 입력하세요",
  "Enter Exchange": "Exchange를 입력하세요",
  "Enter Exchange Type": "Exchange 유형을 입력하세요",
  "Enter Format": "형식을 입력하세요",
  "Enter Host": "호스트를 입력하세요",
  "Enter Index": "인덱스를 입력하세요",
  "Enter Kafka Broker": "Kafka 브로커를 입력하세요",
  "Enter Kafka Topic": "Kafka 토픽을 입력하세요",
  "Enter Kafka Version": "Kafka 버전을 입력하세요",
  "Enter Keep Alive Interval": "Keep Alive 간격을 입력하세요",
  "Enter Key": "키를 입력하세요",
  "Enter Max IO": "최대 IO를 입력하세요",
  "Enter Max Sleep Duration": "최대 대기 시간을 입력하세요",
  "Enter Max Wait": "최대 대기 시간을 입력하세요",
  "Enter Name (Eg. REMOTE-TIER)": "이름을 입력하세요 (예: REMOTE-TIER)",
  "Enter NATS password": "NATS 비밀번호를 입력하세요",
  "Enter NATS Subject": "NATS Subject를 입력하세요",
  "Enter NATS token": "NATS 토큰을 입력하세요",
  "Enter NATS Username": "NATS 사용자 이름을 입력하세요",
  "Enter New Tag Key": "새 태그 키를 입력하세요",
  "Enter New Tag Label": "새 태그 값을 입력하세요",
  "Enter nsqd_address": "nsqd_address를 입력하세요",
  "Enter Password": "비밀번호를 입력하세요",
  "Enter Path Prefix": "경로 접두사를 입력하세요",
  "Enter Ping Interval": "Ping 간격을 입력하세요",
  "Enter Port": "포트를 입력하세요",
  "Enter Prefix": "접두사를 입력하세요",
  "Enter QOS": "QoS를 입력하세요",
  "Enter Queue Dir": "큐 디렉터리를 입력하세요",
  "Enter Queue Directory": "큐 디렉터리를 입력하세요",
  "Enter Queue Limit": "큐 제한을 입력하세요",
  "Enter Reconnect Interval": "재연결 간격을 입력하세요",
  "Enter Requests Max": "최대 요청 수를 입력하세요",
  "Enter Routing Key": "라우팅 키를 입력하세요",
  "Enter SASL Mechanism": "SASL 메커니즘을 입력하세요",
  "Enter SASL Password": "SASL 비밀번호를 입력하세요",
  "Enter SASL Username": "SASL 사용자 이름을 입력하세요",
  "Enter Secret Key": "비밀 키를 입력하세요",
  "Enter SSL Mode": "SSL 모드를 입력하세요",
  "Enter Storage Class": "스토리지 클래스를 입력하세요",
  "Enter Streaming Cluster ID": "스트리밍 클러스터 ID를 입력하세요",
  "Enter Streaming in flight value": "전송 중(In-flight) 메시지 수를 입력하세요",
  "Enter Table Name": "테이블 이름을 입력하세요",
  "Enter Tag Key": "태그 키를 입력하세요",
  "Enter Tag Label": "태그 값을 입력하세요",
  "Enter the new Folder Path": "새 폴더 경로를 입력하세요",
  "Enter TLS Client Auth": "TLS 클라이언트 인증을 입력하세요",
  "Enter TLS Client Cert": "TLS 클라이언트 인증서를 입력하세요",
  "Enter TLS Client Key": "TLS 클라이언트 키를 입력하세요",
  "Enter Topic": "토픽을 입력하세요",
  "Enter URL": "URL을 입력하세요",
  "Enter User": "사용자를 입력하세요",
  "Enter Username": "사용자 이름을 입력하세요",
  Entities: "엔티티",
  "Erasure Health": "EC 상태",
  Error: "오류",
  "Error - File size too large": "오류 - 파일 크기가 너무 큽니다",
  "Error retrieving access keys": "액세스 키를 가져오는 중 오류가 발생했습니다",
  "Error:": "오류:",
  Errors: "오류",
  Erros: "오류",
  "ETAG:": "ETAG:",
  Event: "이벤트",
  "Event Notifications": "이벤트 알림",
  Exchange: "Exchange",
  "Exchange Type": "Exchange 유형",
  "Exclude Folders": "폴더 제외",
  "exclude folders and prefixes": "폴더 및 접두사 제외",
  "Exclude folders and prefixes": "폴더 및 접두사 제외",
  "Excluded Prefixes": "제외된 접두사",
  "Excluded Prefixes :": "제외된 접두사:",
  "Existing Objects": "기존 객체",
  "Expand graph": "그래프 확대",
  "Expire All Versions": "모든 버전 만료",
  "Expire Delete Marker": "삭제 마커 만료",
  "Expired All Versions": "모든 버전 만료됨",
  "Expired Object Delete Marker": "만료된 객체 삭제 마커",
  Expiry: "만료",
  "Expiry Days": "만료 일수",
  Export: "내보내기",
  Extensions: "확장자",
  'Extensions to compress e.g. ".txt", ".log" or ".csv" -  you can write one per field':
    '압축할 확장자 (예: ".txt", ".log", ".csv") - 필드당 하나씩 입력하세요',
  Failed: "실패",
  Failures: "실패",
  False: "아니요",
  Features: "기능",
  February: "2월",
  "File Configuration": "파일 구성",
  "File couldn't be loaded. Please try Download instead":
    "파일을 불러올 수 없습니다. 대신 다운로드를 시도해 주세요",
  "File couldn't be previewed using file extension or mime type. Please try Download instead":
    "파일 확장자 또는 MIME 유형으로 파일을 미리 볼 수 없습니다. 대신 다운로드를 시도해 주세요",
  "File download will be handled directly by the browser.":
    "파일 다운로드는 브라우저에서 직접 처리됩니다.",
  "Files larger than 5 GiB use a single, non-resumable browser request. Use mcli for multipart uploads.":
    "5 GiB보다 큰 파일은 재개할 수 없는 단일 브라우저 요청을 사용합니다. 멀티파트 업로드에는 mcli를 사용하세요.",
  "File or Path to inspect": "검사할 파일 또는 경로",
  "File Preview": "파일 미리보기",
  "File preview couldn't be displayed, Please try Download instead.":
    "파일 미리보기를 표시할 수 없습니다. 대신 다운로드를 시도해 주세요.",
  "Filename should be less than 200 characters long.":
    "파일 이름은 200자 미만이어야 합니다.",
  Filter: "필터",
  "Filter Users": "사용자 필터링",
  "Filter:": "필터:",
  Filters: "필터",
  "Folder cannot have the same name as an existing file":
    "폴더 이름은 기존 파일과 같을 수 없습니다",
  "For each write operation to the bucket, SILO checks all configured replication rules for the bucket and applies the matching rule with highest configured priority.":
    "버킷에 대한 각 쓰기 작업마다 SILO는 버킷에 구성된 모든 복제 규칙을 확인하고 우선순위가 가장 높은 일치 규칙을 적용합니다.",
  'For each write operation to this "source" bucket, SILO checks all configured replication rules and applies the matching rule with highest configured priority.':
    '이 "원본" 버킷에 대한 각 쓰기 작업마다 SILO는 구성된 모든 복제 규칙을 확인하고 우선순위가 가장 높은 일치 규칙을 적용합니다.',
  "For per-object retention settings, defer to the documentation for the PUT operation used by your preferred SDK.":
    "개별 객체별 보존 설정은 사용하는 SDK의 PUT 작업 문서를 참조하세요.",
  "For SSE-S3 or SSE-KMS encryption via KMS, all sites must have access to a central KMS deployment server.":
    "KMS를 통한 SSE-S3 또는 SSE-KMS 암호화를 사용하려면 모든 사이트가 중앙 KMS 배포 서버에 액세스할 수 있어야 합니다.",
  Format: "형식",
  "full attribution stack": "전체 저작자 표시 정보",
  "Full Log Information": "전체 로그 정보",
  "Function Name": "함수 이름",
  Functions: "함수",
  "GET - Object accessed": "GET - 객체 액세스됨",
  "Get Information": "정보 가져오기",
  "GNU Affero General Public License, version 3":
    "GNU Affero 일반 공중 사용 허가서 버전 3",
  "GNU AGPL v3 full text": "GNU AGPL v3 전문",
  Governance: "거버넌스",
  Group: "그룹",
  "Group Mappings": "그룹 매핑",
  "Group Name": "그룹 이름",
  "Group Status:": "그룹 상태:",
  "Groups provide a simplified method for managing shared permissions among users with common access patterns and workloads. Client’s cannot authenticate to a SILO deployment using a group as an identity.":
    "그룹은 공통된 액세스 패턴과 워크로드를 가진 사용자들 간의 공유 권한을 간편하게 관리할 수 있는 방법을 제공합니다. 클라이언트는 그룹을 ID로 사용하여 SILO 배포에 인증할 수 없습니다.",
  "Groups with this Policy associated": "이 정책이 연결된 그룹",
  "Guide to access policy structure": "액세스 정책 구조 안내",
  hard: "하드",
  Heal: "복구",
  "Health Check Duration": "상태 확인 간격",
  "Health Info (Preview)": "상태 정보(미리보기)",
  "Health Report": "상태 보고서",
  "Health Report complete": "상태 보고서 완료됨",
  "Health Report file is ready to be downloaded.":
    "상태 보고서 파일을 다운로드할 준비가 되었습니다.",
  "Health report generated successfully!":
    "상태 보고서가 생성되었습니다!",
  "Health Report in progress...": "상태 보고서 생성 중...",
  "Health Report started. Please do not refresh page during diagnosis.":
    "상태 보고서 생성을 시작했습니다. 진단 중에는 페이지를 새로고침하지 마세요.",
  Healthy: "정상",
  "Hide advanced Filters": "고급 필터 숨기기",
  "Hide Bucket Naming Rules": "버킷 명명 규칙 숨기기",
  "Hide Object Versions": "객체 버전 숨기기",
  hour: "시간",
  hours: {
    other: "시간",
  },
  Hours: "시간",
  "IAM conditional statements": "IAM 조건문",
  "IAM Policy": "IAM 정책",
  Id: "ID",
  Identifier: "식별자",
  "Identity provider Client ID": "ID 공급자 클라이언트 ID",
  "Identity provider Client Secret": "ID 공급자 클라이언트 시크릿",
  "If the Health report cannot be generated at this time, please wait a moment and try again.":
    "현재 상태 보고서를 생성할 수 없는 경우 잠시 후 다시 시도해 주세요.",
  "If you are looking to change MINIO_ROOT_USER credentials,":
    "MINIO_ROOT_USER 자격 증명을 변경하려는 경우",
  "ILM - Object Transitioned": "ILM - 객체 전환됨",
  "ILM Rule": "ILM 규칙",
  Import: "가져오기",
  "incorporates and modifies": "포함 및 수정",
  Index: "인덱스",
  "Initially, only one of the sites added for replication may have data. After site-replication is successfully configured, this data is replicated to the other (initially empty) sites. Subsequently, objects may be written to any of the sites, and they will be replicated to all other sites.":
    "초기에는 복제용으로 추가된 사이트 중 한 곳에만 데이터가 있어야 합니다. 사이트 복제 구성이 완료되면 이 데이터가 다른(초기에는 비어 있는) 사이트로 복제됩니다. 이후에는 어느 사이트에든 객체를 쓸 수 있으며 모든 다른 사이트로 복제됩니다.",
  "Inspect Decryption Key": "복호화 키 검사",
  "Inspect Object": "객체 검사",
  "Inspect this file": "이 파일 검사",
  Internal: "내부",
  "Invalid bucket name": "잘못된 버킷 이름입니다",
  "Invalid Endpoint set": "잘못된 엔드포인트가 설정되었습니다",
  "Invalid Name": "잘못된 이름입니다",
  January: "1월",
  "JSON Results:": "JSON 결과:",
  July: "7월",
  June: "6월",
  "Just now": "방금 전",
  "Kafka topic used for bucket notifications":
    "버킷 알림에 사용할 Kafka 토픽",
  "Keep Alive Interval": "Keep Alive 간격",
  "Keep-alive interval for MQTT connections in s,m,h,d":
    "MQTT 연결의 Keep-alive 간격(단위: s, m, h, d)",
  Key: "키",
  "Key Management Service Endpoints:": "키 관리 서비스(KMS) 엔드포인트:",
  "Key Name": "키 이름",
  "Key name cannot contain spaces": "키 이름에는 공백을 포함할 수 없습니다",
  Keys: "키",
  "KMS Key ID": "KMS 키 ID",
  "Last Modified": "최종 수정일",
  "Last modified:": "최종 수정일:",
  "Last Modified:": "최종 수정일:",
  "Latency Histogram": "지연 시간 히스토그램",
  "LDAP Enabled": "LDAP 활성화됨",
  "Learn more about {link}.": "{link}에 대해 자세히 알아보세요.",
  "Learn more about Access Keys": "액세스 키에 대해 자세히 알아보기",
  "Learn more about Groups": "그룹에 대해 자세히 알아보기",
  "Learn more about LDAP Configurations": "LDAP 구성에 대해 자세히 알아보기",
  "Learn more about OpenID Connect Configurations":
    "OpenID Connect 구성에 대해 자세히 알아보기",
  "Learn more about Policies": "정책에 대해 자세히 알아보기",
  "Learn more about the Users feature": "사용자 기능에 대해 자세히 알아보기",
  "Learn more about TIERS": "스토리지 계층에 대해 자세히 알아보기",
  "Legal Hold": "법적 보존",
  "Legal Hold Status": "법적 보존 상태",
  "Legal Hold:": "법적 보존:",
  "licensing in full": "전체 라이선스 정보",
  Lifecycle: "수명 주기",
  "Lifecycle Configuration": "수명 주기 구성",
  "Lifecycle Rules": "수명 주기 규칙",
  Link: "링크",
  'List of etcd endpoints e.g. "http://localhost:2379" - you can write one per field':
    'etcd 엔드포인트 목록 (예: "http://localhost:2379") - 필드당 하나씩 입력하세요',
  "List of origins allowed for CORS requests":
    "CORS 요청이 허용되는 원본 목록",
  "List of Replicated Sites": "복제된 사이트 목록",
  "Load more": "더 불러오기",
  "Load more Versions": "버전 더 불러오기",
  "Load Time": "로드 시간",
  "Loading nodes": "노드 불러오는 중",
  "Local Buckets to replicate": "복제할 로컬 버킷",
  Location: "위치",
  Locking: "잠금",
  "Log Details": "로그 세부 정보",
  "Logger Webhook": "로거 Webhook",
  "Lookup Bind DN is required": "조회 바인드 DN은 필수입니다",
  "Lookup Bind Password is required": "조회 바인드 비밀번호는 필수입니다",
  "Lookup Bind Password must be re-entered to change LDAP configurations":
    "LDAP 구성을 변경하려면 조회 바인드 비밀번호를 다시 입력해야 합니다",
  "Manage Groups": "그룹 관리",
  Mandatory: "필수",
  "Manually Configure String": "연결 문자열 수동 구성",
  March: "3월",
  "Max IO": "최대 IO",
  "Max Sleep": "최대 대기 시간",
  "Max Wait": "최대 대기 시간",
  "Maximum Replication Workers": "최대 복제 워커 수",
  "Maximum number of replication workers (1–500, default 500)":
    "최대 복제 워커 수(1–500, 기본값 500)",
  "Maximum IO requests allowed between objects to slow down heal operation, e.g. 3":
    "복구 작업 속도를 늦추기 위해 객체 간 허용되는 최대 IO 요청 수 (예: 3)",
  "Maximum limit for undelivered messages, defaults to '10000'":
    "미전달 메시지의 최대 수(기본값: '10000')",
  "Maximum number of concurrent requests, e.g. '1600'":
    "최대 동시 요청 수 (예: '1600')",
  "Maximum sleep duration between objects to slow down heal operation, e.g. 2s":
    "복구 작업 속도를 늦추기 위한 객체 간 최대 대기 시간 (예: 2s)",
  "Maximum wait time between operations, defaults to '15s'":
    "작업 간 최대 대기 시간 (기본값: '15s')",
  May: "5월",
  "May try again or download Health report JSON File.":
    "다시 시도하거나 상태 보고서 JSON 파일을 다운로드할 수 있습니다.",
  Members: "구성원",
  "Memory Info": "메모리 정보",
  Metadata: "메타데이터",
  "Metadata Sync": "메타데이터 동기화",
  Method: "메서드",
  "Mime Types": "MIME 유형",
  'Mime types e.g. "text/*", "application/json" or "application/xml" - you can write one per field':
    'MIME 유형 (예: "text/*", "application/json" 또는 "application/xml") - 필드당 하나씩 입력하세요',
  minute: "분",
  minutes: {
    other: "분",
  },
  Minutes: "분",
  Mode: "모드",
  "Mode:": "모드:",
  month: "개월",
  months: {
    other: "개월",
  },
  "More filter options": "추가 필터 옵션",
  "MQTT password": "MQTT 비밀번호",
  "MQTT server endpoint e.g. `tcp://localhost:1883`":
    "MQTT 서버 엔드포인트 (예: `tcp://localhost:1883`)",
  "MQTT username": "MQTT 사용자 이름",
  "Multi Bucket lifecycle Assignments Results":
    "다중 버킷 수명 주기 할당 결과",
  Name: "이름",
  "Name for identity provider configuration": "ID 공급자 구성 이름",
  "Name of the AMQP exchange": "AMQP Exchange 이름",
  'Name of the location of the server e.g. "us-west-rack2"':
    '서버 위치 이름 (예: "us-west-rack2")',
  "Name of the MQTT topic to publish": "게시할 MQTT 토픽 이름",
  "Name:": "이름:",
  'Namespace prefix to isolate tenants e.g. "customer1/"':
    '테넌트 격리를 위한 네임스페이스 접두사 (예: "customer1/")',
  "NATS password": "NATS 비밀번호",
  "NATS server address e.g. '0.0.0.0:4222'":
    "NATS 서버 주소 (예: '0.0.0.0:4222')",
  "NATS subscription subject": "NATS 구독 Subject",
  "NATS token": "NATS 토큰",
  "NATS username": "NATS 사용자 이름",
  "Network Info": "네트워크 정보",
  "New {entity} Created": "새 {entity} 생성됨",
  "New Audit Webhook": "새 감사 Webhook",
  "New Endpoint": "새 엔드포인트",
  "New Endpoint:": "새 엔드포인트:",
  "New Folder Path": "새 폴더 경로",
  "New Logger Webhook": "새 로거 Webhook",
  "New Password": "새 비밀번호",
  "New passwords don't match": "새 비밀번호가 일치하지 않습니다",
  "New Tag Key": "새 태그 키",
  "New Tag Label": "새 태그 값",
  Next: "다음",
  No: "아니요",
  "No changes applied": "적용된 변경 사항이 없습니다",
  "No Changes at this time": "현재 변경 사항이 없습니다",
  "No data available": "사용 가능한 데이터가 없습니다",
  "No Groups Available": "사용 가능한 그룹이 없습니다",
  "No Policies Available": "사용 가능한 정책이 없습니다",
  "No query results yet": "아직 쿼리 결과가 없습니다",
  "No Results Available": "사용 가능한 결과가 없습니다",
  "No Users to display": "표시할 사용자가 없습니다",
  "No Wait": "대기 안 함",
  "no-expiry": "만료 없음",
  "Nodes:": "노드:",
  "Non-blocking message delivery when set to 'on', default is 'off'":
    "'on'으로 설정하면 논블로킹 방식으로 메시지를 전달합니다(기본값: 'off')",
  "Non-Current": "이전 버전",
  "Non-current Expiration Days": "이전 버전 만료 일수",
  "Non-current Transition Days": "이전 버전 전환 일수",
  "Non-Current Version": "이전 버전",
  "Non-current Version Transition Storage Class": "이전 버전 전환 스토리지 클래스",
  None: "없음",
  "Not what you expected?": "원하는 결과가 아닌가요?",
  "Note:": "참고:",
  "Note: AccessKey and SecretKey values for every site is required while adding or editing peer sites":
    "참고: 피어 사이트를 추가하거나 편집할 때는 모든 사이트의 AccessKey 및 SecretKey 값이 필요합니다",
  November: "11월",
  "NSQ server address e.g. '127.0.0.1:4150'":
    "NSQ 서버 주소 (예: '127.0.0.1:4150')",
  "NSQ topic": "NSQ 토픽",
  "NSQD Address": "NSQD 주소",
  "NULL VERSION": "NULL 버전",
  "Number of {unit} must be less than or equal to 2147483647":
    "{unit} 수는 2147483647 이하여야 합니다",
  "Number of {unit} to retain must be greater than zero":
    "보존할 {unit} 수는 0보다 커야 합니다",
  "Number of messages to publish without waiting for ACKs":
    "ACK를 기다리지 않고 게시할 메시지 수",
  Object: "객체",
  "Object Date": "객체 날짜",
  "Object Filters": "객체 필터",
  "Object Info": "객체 정보",
  "Object Locking:": "객체 잠금:",
  "Object Size": "객체 크기",
  "Object Version": "객체 버전",
  "Objects deleted successfully.": "객체가 삭제되었습니다.",
  "Objects in excluded prefixes do not replicate to any peer site or remote site.":
    "제외된 접두사의 객체는 피어 사이트 또는 원격 사이트로 복제되지 않습니다.",
  "Objects List unavailable. Please review your WebSockets configuration and try again":
    "객체 목록을 사용할 수 없습니다. WebSockets 구성을 확인한 후 다시 시도하세요",
  "Objects:": "객체:",
  "Objs/S": "객체/초",
  October: "10월",
  of: "/",
  "Only empty tiers can be deleted. If the tier has had objects transitioned into it, it cannot be removed.":
    "비어 있는 계층만 삭제할 수 있습니다. 객체가 전환된 적이 있는 계층은 제거할 수 없습니다.",
  "Opaque string or JWT authorization token":
    "불투명 문자열 또는 JWT 권한 부여 토큰",
  "Open Dialog": "대화상자 열기",
  "OpenID Configurations": "OpenID 구성",
  "OS Info": "OS 정보",
  other: "기타",
  "Password for LDAP read-only service account used to perform DN and group lookups":
    "DN 및 그룹 조회를 수행하는 데 사용되는 LDAP 읽기 전용 서비스 계정의 비밀번호",
  "Password for SASL/PLAIN or SASL/SCRAM authentication":
    "SASL/PLAIN 또는 SASL/SCRAM 인증용 비밀번호",
  "Passwords must be at least 8 characters long":
    "비밀번호는 8자 이상이어야 합니다",
  Path: "경로",
  "Path cannot start with /": "경로는 /로 시작할 수 없습니다",
  "Path copied to clipboard": "경로가 클립보드에 복사되었습니다",
  "Path Prefix": "경로 접두사",
  "Path to certificate chain of the target NATS server":
    "대상 NATS 서버 인증서 체인 경로",
  "Path to client certificate for mTLS authorization":
    "mTLS 권한 부여용 클라이언트 인증서 경로",
  "Path to client key for mTLS authorization":
    "mTLS 권한 부여용 클라이언트 키 경로",
  "Peer Sites": "피어 사이트",
  "Perform bitrot scan on disks when checking objects during scanner":
    "스캐너 실행 중 객체 확인 시 디스크에서 비트 로트 스캔을 수행합니다",
  "Performance test": "성능 테스트",
  "Persist queue across broker restarts when set to 'on', default is 'off'":
    "'on'으로 설정하면 브로커 재시작 후에도 큐를 유지합니다(기본값: 'off')",
  "Ping Interval": "Ping 간격",
  "Please avoid the use of root credentials for this feature":
    "이 기능에는 루트 자격 증명을 사용하지 마세요",
  "Please configure {entity} first to use this feature.":
    "이 기능을 사용하려면 먼저 {entity}을(를) 구성하세요.",
  "Please deploy a server in {distributedMode} to use these features.":
    "이 기능들을 사용하려면 {distributedMode}로 서버를 배포하세요.",
  "Please deploy a server in {mode} to use this feature.":
    "이 기능을 사용하려면 {mode}로 서버를 배포하세요.",
  "N/A": "해당 없음",
  "Enter a positive quota below 8 PiB, with up to two decimal places. Use mcli for larger quotas.":
    "8 PiB 미만의 양수 할당량을 소수점 이하 둘째 자리까지 입력하세요. 더 큰 할당량은 mcli를 사용하세요.",
  "The current quota is 8 PiB or larger, which the browser cannot edit exactly. Change it with mcli, enter a smaller quota, or disable it here.":
    "현재 할당량이 8 PiB 이상이므로 브라우저에서 정확하게 편집할 수 없습니다. mcli로 변경하거나 더 작은 할당량을 입력하거나 여기에서 비활성화하세요.",
  "Please Login via the configured external identity provider.":
    "구성된 외부 ID 공급자를 통해 로그인하세요.",
  "Please note": "참고 사항",
  "Please note that this may cause your system to not be accessible":
    "이 작업으로 인해 시스템에 액세스할 수 없게 될 수 있으니 주의하세요",
  "Please refer to {link} credentials.": "{link} 자격 증명을 참조하세요.",
  "Please select / type the desired remote bucket were you want the local data to be replicated.":
    "로컬 데이터를 복제할 대상 원격 버킷을 선택하거나 입력하세요.",
  "Please select a valid duration.": "유효한 기간을 선택하세요.",
  "Please select Groups on which you want to apply Policies":
    "정책을 적용할 그룹을 선택하세요",
  "Please verify that string is uppercase only and contains valid characters (numbers, dashes & underscores).":
    "문자열이 대문자로만 구성되어 있고 유효한 문자(숫자, 하이픈, 밑줄)만 포함하는지 확인하세요.",
  Policy: "정책",
  "Policy has no statements": "정책에 Statement가 없습니다",
  "Policy mapping": "정책 매핑",
  "Policy Mappings": "정책 매핑",
  "Policy Name": "정책 이름",
  "Policy name cannot be empty": "정책 이름은 비워 둘 수 없습니다",
  "Policy successfully updated": "정책이 업데이트되었습니다",
  "Policy Summary": "정책 요약",
  "Portions © 2015–2026 MinIO, Inc.": "일부 © 2015–2026 MinIO, Inc.",
  prefix: "접두사",
  Prefix: "접두사",
  "Preliminar Results:": "예비 결과:",
  preview: "미리보기",
  Preview: "미리보기",
  "Preview - {object}": "미리보기 - {object}",
  "Preview Selected File": "선택한 파일 미리보기",
  "Preview this File": "이 파일 미리보기",
  "Preview unavailable": "미리보기를 사용할 수 없습니다",
  Priority: "우선순위",
  private: "비공개",
  Private: "비공개",
  "Process Info": "프로세스 정보",
  public: "공개",
  Public: "공개",
  "PUT - Object Uploaded": "PUT - 객체 업로드됨",
  "Query Filters": "쿼리 필터",
  "Query Results": "쿼리 결과",
  Queue: "큐",
  "Queue Dir": "큐 디렉터리",
  "Queue Directory": "큐 디렉터리",
  "Queue Limit": "큐 제한",
  "Quietly ignore undelivered messages when set to 'off', default is 'on'":
    "'off'로 설정하면 미전달 메시지를 무시합니다(기본값: 'on')",
  quota: "할당량",
  Quota: "할당량",
  "Quota:": "할당량:",
  "Randomized access credentials are recommended, and provided by default. You may use your own custom Access Key and Secret Key by replacing the default values. After creation of any Access Key, you will be given the opportunity to view and download the account credentials.":
    "무작위로 생성된 액세스 자격 증명 사용을 권장하며 기본값으로 제공됩니다. 기본값을 대체하여 사용자 지정 액세스 키와 비밀 키를 사용할 수도 있습니다. 액세스 키 생성 후 계정 자격 증명을 확인하고 다운로드할 수 있습니다.",
  "Raw Policy": "원본 정책",
  readonly: "읽기 전용",
  readwrite: "읽기/쓰기",
  "Reconnect Interval": "재연결 간격",
  "Reconnect interval for MQTT connections in s,m,h,d":
    "MQTT 연결의 재연결 간격(단위: s, m, h, d)",
  "Redirect URI Dynamic": "동적 리디렉션 URI",
  "Redis key to store/update events, key is auto-created":
    "이벤트를 저장/업데이트할 Redis 키(키는 자동 생성됨)",
  "Redis server password": "Redis 서버 비밀번호",
  "Redis server's address e.g. `localhost:6379`":
    "Redis 서버 주소 (예: `localhost:6379`)",
  Refresh: "새로고침",
  "Refresh List": "목록 새로고침",
  Region: "리전",
  "Remote Bucket Assignments": "원격 버킷 매핑",
  "Remote Configuration": "원격 구성",
  "Remote Endpoint Configuration": "원격 엔드포인트 구성",
  "Remote Host": "원격 호스트",
  "remote tier": "원격 계층",
  "Remove Row": "행 제거",
  "Remove Selected Replication Rules": "선택한 복제 규칙 제거",
  "Remove Selected Rules": "선택한 규칙 제거",
  "Remove the reference to the object if no versions are left":
    "남은 버전이 없으면 객체에 대한 참조를 제거합니다",
  "Removes all the versions of the object already expired":
    "이미 만료된 객체의 모든 버전을 제거합니다",
  "Rename Download": "다운로드 이름 변경",
  "REPLICA - Object Replicated": "REPLICA - 객체 복제됨",
  "Replicate existing objects": "기존 객체 복제",
  "Replicate soft deletes": "일시 삭제 복제",
  "Replicate versioned deletes": "버전 삭제 복제",
  Replication: "복제",
  "Replication Mode": "복제 모드",
  "Replication Options": "복제 옵션",
  "Replication Rules": "복제 규칙",
  "Replication Status": "복제 상태",
  "Replication status for {type}: {name}.": "{type}: {name}의 복제 상태입니다.",
  "Replication status from all Sites": "모든 사이트의 복제 상태",
  "Replication:": "복제:",
  "Reported Usage:": "보고된 사용량:",
  "Request Content Length": "요청 콘텐츠 길이",
  "Request ID": "요청 ID",
  "Requests Max": "최대 요청 수",
  "Requests that took T ms or less": "T ms 이하 소요된 요청",
  Reset: "초기화",
  "Reset Configuration": "구성 초기화",
  "Reset Default Webhook": "기본 Webhook 초기화",
  "Resources:": "리소스:",
  "Response Content Length": "응답 콘텐츠 길이",
  "Response Status": "응답 상태",
  "Response Status Code": "응답 상태 코드",
  "Response Threshold": "응답 임계값",
  Restart: "다시 시작",
  "Restore Defaults": "기본값 복원",
  "Restore File Version": "파일 버전 복원",
  "Restore this version": "이 버전 복원",
  "Restrict beyond user policy": "사용자 정책 범위 내에서 추가 제한",
  Results: "결과",
  Retention: "보존",
  "Retention Mode": "보존 모드",
  "Retention Policy:": "보존 정책:",
  "Retention Unit": "보존 단위",
  "Retention Validity": "보존 기간",
  "Retention:": "보존:",
  Retest: "다시 테스트",
  "Retry Health Report": "상태 보고서 다시 시도",
  Rewind: "시점 복원",
  "Rewind - {bucket}": "시점 복원 - {bucket}",
  "Rewind Bucket": "버킷 시점 복원",
  "Rewind to": "시점 복원 시점",
  "Role Policy": "역할 정책",
  rotating: "교체 중",
  "Routing Key": "라우팅 키",
  "Routing key for publishing": "게시에 사용할 라우팅 키",
  "Rule State": "규칙 상태",
  "Rule Type": "규칙 유형",
  "Running {mcDu} without the {flag} flag or {df} will provide different values corresponding to the size of all {current} versions and the physical disk space occupied respectively.":
    "{flag} 플래그 없이 {mcDu}를 실행하거나 {df}를 실행하면 각각 모든 {current} 버전의 크기와 실제 점유된 물리적 디스크 공간에 해당하는 서로 다른 값이 표시됩니다.",
  "S3 lifecycle": "S3 수명 주기",
  "SASL authentication mechanism": "SASL 인증 메커니즘",
  "SASL authentication mechanism, default 'PLAIN'":
    "SASL 인증 메커니즘 (기본값: 'PLAIN')",
  "SASL Mechanism": "SASL 메커니즘",
  "SASL Password": "SASL 비밀번호",
  "SASL Username": "SASL 사용자 이름",
  "Save Event Destination": "이벤트 대상 저장",
  "Save Tier Configuration": "계층 구성 저장",
  Scanner: "스캐너",
  "SCANNER - Object has too many versions / Prefixes has too many sub-folders":
    "SCANNER - 객체의 버전이 너무 많거나 접두사에 하위 폴더가 너무 많습니다",
  "Scanner delay multiplier, defaults to '10.0'":
    "스캐너 지연 배수 (기본값: '10.0')",
  Scopes: "범위",
  Search: "검색",
  "Search Access Keys": "액세스 키 검색",
  "Search Groups": "그룹 검색",
  "Search Keys with pattern": "패턴으로 키 검색",
  "Search members": "구성원 검색",
  "Search Policies": "정책 검색",
  "Search target": "검색 대상",
  "Search Users": "사용자 검색",
  second: "초",
  seconds: {
    other: "초",
  },
  "Secret Key": "비밀 키",
  "SecretKey is required": "비밀 키는 필수입니다",
  "Select {expiry} to delete Objects per this rule. Select {transition} to move Objects to a remote storage {tier} per this rule.":
    "이 규칙에 따라 객체를 삭제하려면 {expiry}을(를) 선택하세요. 이 규칙에 따라 객체를 원격 스토리지 {tier}(으)로 이동하려면 {transition}을(를) 선택하세요.",
  "Select Bucket": "버킷 선택",
  "Select from the list of displayed users to assign users to the new group at creation. These users inherit the policies assigned to the group.":
    "표시된 사용자 목록에서 선택하여 생성 시 새 그룹에 사용자를 할당하세요. 이 사용자들은 그룹에 할당된 정책을 상속합니다.",
  "Select Groups to delete": "삭제할 그룹 선택",
  "Select Multiple Versions": "여러 버전 선택",
  "Select Policy": "정책 선택",
  "Select the desired level of access available to unauthenticated Users":
    "인증되지 않은 사용자에게 허용할 액세스 수준을 선택하세요",
  "Select Tier Type": "계층 유형 선택",
  "Select to set expiry by days or newer noncurrent versions":
    "일수 또는 최신 이전 버전 수를 기준으로 만료를 설정하려면 선택하세요",
  "Select Users to delete": "삭제할 사용자 선택",
  "Select Users to group": "그룹에 추가할 사용자 선택",
  "Select whether to apply the rule to current or non-current Object {versions}":
    "규칙을 현재 또는 이전 객체 {versions} 중 어디에 적용할지 선택하세요",
  "Selected Group": "선택한 그룹",
  "Selected Groups": "선택한 그룹",
  "Selected Object": "선택한 객체",
  "Selected Objects:": "선택한 객체:",
  "Selected User": "선택한 사용자",
  "Selected Users": "선택한 사용자",
  September: "9월",
  Series: "시리즈",
  server: "서버",
  "Server Address": "서버 주소",
  "Server Address is required": "서버 주소는 필수입니다",
  "Server Config": "서버 구성",
  "Server Health Info": "서버 상태 정보",
  "Server Insecure": "서버 인증서 검증 건너뛰기",
  "Server Location": "서버 위치",
  "server-side bucket replication": "서버 측 버킷 복제",
  "Server, client and Console are all AGPLv3. SILO's documentation is CC BY 4.0 — {licensing}.":
    "서버, 클라이언트 및 콘솔은 모두 AGPLv3입니다. SILO 문서는 CC BY 4.0입니다 — {licensing}.",
  Service: "서비스",
  "Service Accounts": "서비스 계정",
  Services: "서비스",
  Set: "설정",
  "Set Anonymous Access to this Folder": "이 폴더에 익명 액세스 설정",
  "Set Bucket Replication": "버킷 복제 설정",
  "Set Groups": "그룹 설정",
  "Set Legal Hold": "법적 보존 설정",
  "Set Lifecycle to multiple buckets": "여러 버킷에 수명 주기 설정",
  "Set Multiple Bucket Replication": "다중 버킷 복제 설정",
  "Set Non-current Version Transition Storage Class":
    "이전 버전 전환 스토리지 클래스 설정",
  "Set Policies": "정책 설정",
  "Set Retention Configuration": "보존 구성 설정",
  "Set Retention Policy": "보존 정책 설정",
  "Set the quality of service priority, defaults to '0'":
    "서비스 품질(QoS) 우선순위를 설정합니다(기본값: '0')",
  "Set to '1' for non-persistent or '2' for persistent queue":
    "비지속성 큐는 '1', 지속성 큐는 '2'로 설정하세요",
  "Set to 'on' for exchange to be not used directly by publishers, but only when bound to other exchanges":
    "'on'으로 설정하면 게시자가 Exchange를 직접 사용하지 않고 다른 Exchange에 바인딩된 경우에만 사용합니다",
  "Set to 'on' to enable asynchronous publish":
    "비동기 게시를 활성화하려면 'on'으로 설정하세요",
  "Set to 'on' to enable SASL authentication":
    "SASL 인증을 활성화하려면 'on'으로 설정하세요",
  "Set to 'on' to enable TLS": "TLS를 활성화하려면 'on'으로 설정하세요",
  "Set to 'on' to use streaming NATS server":
    "NATS Streaming 서버를 사용하려면 'on'으로 설정하세요",
  "Setting a {quota} assigns a hard limit to a bucket beyond which SILO does not allow writes.":
    "{quota}을(를) 설정하면 버킷에 하드 제한이 적용되어 이를 초과하면 SILO가 쓰기를 허용하지 않습니다.",
  "Setting an {anonymous} policy allows clients to access the Bucket or prefix contents and perform actions consistent with the specified policy without authentication.":
    "{anonymous} 정책을 설정하면 클라이언트가 인증 없이 버킷이나 접두사 콘텐츠에 액세스하고 지정된 정책에 따른 작업을 수행할 수 있습니다.",
  Share: "공유",
  "Share File": "파일 공유",
  "Share Selected File": "선택한 파일 공유",
  "Share this File": "이 파일 공유",
  "Share this version": "이 버전 공유",
  "Share URL Copied to clipboard": "공유 URL이 클립보드에 복사되었습니다",
  'Shared bucket DNS records, default is "/skydns"':
    '공유 버킷 DNS 레코드 (기본값: "/skydns")',
  "Show advanced Filters": "고급 필터 표시",
  "Show Current Data": "현재 데이터 표시",
  "Show deleted objects": "삭제된 객체 표시",
  "Show Rewind Data": "시점 복원 데이터 표시",
  "Show/Hide": "표시/숨기기",
  "SILO {bucketNotifications} allow administrators to send notifications to supported external services on certain object or bucket events.":
    "SILO {bucketNotifications}을(를) 사용하면 관리자가 특정 객체 또는 버킷 이벤트 발생 시 지원되는 외부 서비스로 알림을 보낼 수 있습니다.",
  "SILO {objectLocking} enforces Write-Once Read-Many (WORM) immutability to protect versioned objects from deletion.":
    "SILO {objectLocking}은 WORM(Write-Once Read-Many) 불변성을 적용하여 버전 관리되는 객체가 삭제되지 않도록 보호합니다.",
  "SILO {serverSideReplication} is an automatic bucket-level configuration that synchronizes objects between a source and destination bucket.":
    "SILO {serverSideReplication}는 원본 버킷과 대상 버킷 간에 객체를 동기화하는 자동 버킷 수준 구성입니다.",
  "SILO bucket notifications allow administrators to send notifications to supported external services on certain object or bucket events. SILO supports bucket and object-level S3 events similar to the Amazon S3 Event Notifications.":
    "SILO 버킷 알림을 사용하면 관리자가 특정 객체 또는 버킷 이벤트 발생 시 지원되는 외부 서비스로 알림을 보낼 수 있습니다. SILO는 Amazon S3 이벤트 알림과 유사한 버킷 및 객체 수준 S3 이벤트를 지원합니다.",
  "SILO derives its behavior and syntax from {s3Lifecycle} for compatibility in migrating workloads and lifecycle rules from S3 to SILO.":
    "SILO는 워크로드와 수명 주기 규칙을 S3에서 SILO로 마이그레이션할 때의 호환성을 위해 {s3Lifecycle}의 동작과 구문을 따릅니다.",
  "SILO does not enable existing object replication by default. Objects created before replication was configured or while replication is disabled are not synchronized to the target deployment unless replication of existing objects is enabled.":
    "SILO는 기본적으로 기존 객체 복제를 활성화하지 않습니다. 기존 객체 복제가 활성화되어 있지 않으면 복제 구성 이전에 생성되었거나 복제가 비활성화된 동안 생성된 객체는 대상 배포로 동기화되지 않습니다.",
  "SILO Health Info": "SILO 상태 정보",
  "SILO Object Lifecycle Management allows creating rules for time or date based automatic transition or expiry of objects. For object transition, SILO automatically moves the object to a configured remote storage tier.":
    "SILO 객체 수명 주기 관리를 사용하면 시간 또는 날짜를 기준으로 객체를 자동 전환하거나 만료시키는 규칙을 만들 수 있습니다. 객체 전환 시 SILO는 구성된 원격 스토리지 계층으로 객체를 자동 이동합니다.",
  "SILO or other S3-compatible storage": "SILO 또는 기타 S3 호환 스토리지",
  "SILO PBAC is built for compatibility with AWS IAM policy syntax, structure, and behavior.":
    "SILO PBAC는 AWS IAM 정책 구문, 구조 및 동작과의 호환성을 위해 설계되었습니다.",
  "SILO queries the configured Active Directory / LDAP server to verify the credentials specified by the application and optionally return a list of groups in which the user has membership. SILO supports two modes (Lookup-Bind Mode and Username-Bind Mode) for performing these queries":
    "SILO는 구성된 Active Directory / LDAP 서버를 쿼리하여 애플리케이션이 지정한 자격 증명을 확인하고, 선택적으로 사용자가 속한 그룹 목록을 반환합니다. SILO는 이러한 쿼리를 수행하기 위한 두 가지 모드(Lookup-Bind 모드 및 Username-Bind 모드)를 지원합니다",
  "SILO recommends using Lookup-Bind mode as the preferred method for verifying AD/LDAP credentials. Username-Bind mode is a legacy method retained for backwards compatibility only.":
    "SILO는 AD/LDAP 자격 증명 확인 시 Lookup-Bind 모드를 기본 방식으로 권장합니다. Username-Bind 모드는 이전 버전과의 호환성을 위해서만 유지되는 레거시 방식입니다.",
  "SILO requires versioning to support replication.":
    "SILO에서 복제를 지원하려면 버전 관리가 필요합니다.",
  "SILO supports automatically replicating existing objects in a bucket; this setting is enabled by default. Please note that objects created before replication was configured or while replication is disabled are not synchronized to the target deployment in case this setting is not enabled.":
    "SILO는 버킷의 기존 객체를 자동으로 복제하는 기능을 지원하며, 이 설정은 기본적으로 활성화되어 있습니다. 이 설정이 비활성화되어 있으면 복제 구성 이전에 생성되었거나 복제가 비활성화된 동안 생성된 객체는 대상 배포로 동기화되지 않으니 유의하세요.",
  "SILO supports creating object transition lifecycle management rules, where SILO can automatically move an object to a remote storage “tier”.":
    "SILO는 객체 전환 수명 주기 관리 규칙 생성을 지원하며, 이를 통해 객체를 원격 스토리지 “계층”으로 자동 이동할 수 있습니다.",
  "SILO supports enabling automatic {sseKms} and {sseS3} encryption of all objects written to a bucket using a specific External Key (EK) stored on the external KMS.":
    "SILO는 외부 KMS에 저장된 특정 외부 키(EK)를 사용하여 버킷에 기록되는 모든 객체에 자동 {sseKms} 및 {sseS3} 암호화를 활성화할 수 있도록 지원합니다.",
  "SILO supports enabling replication of existing objects in a bucket.":
    "SILO는 버킷의 기존 객체에 대한 복제 활성화를 지원합니다.",
  "SILO supports keeping multiple {versions} of an object in a single bucket.":
    "SILO는 단일 버킷에 객체의 여러 {versions}을 유지할 수 있도록 지원합니다.",
  "SILO supports replicating delete operations, where SILO synchronizes deleting specific object versions and new delete markers. Delete operation replication uses the same replication process as all other replication operations.":
    "SILO는 삭제 작업 복제를 지원하여 특정 객체 버전 삭제와 새 삭제 마커를 동기화합니다. 삭제 작업 복제는 다른 모든 복제 작업과 동일한 복제 프로세스를 사용합니다.",
  "SILO supports server-side and client-side replication of objects between source and destination buckets.":
    "SILO는 원본 버킷과 대상 버킷 간의 서버 측 및 클라이언트 측 객체 복제를 지원합니다.",
  "SILO supports setting both {bucketDefault} and per-object retention rules.":
    "SILO는 {bucketDefault} 보존 규칙과 개별 객체별 보존 규칙 설정을 모두 지원합니다.",
  "SILO supports the following Tier types:":
    "SILO는 다음 계층 유형을 지원합니다:",
  "SILO supports using an Active Directory or LDAP (AD/LDAP) service for external management of user identities. Configuring an external IDentity Provider (IDP) enables Single-Sign On (SSO) workflows, where applications authenticate against the external IDP before accessing SILO.":
    "SILO는 사용자 ID의 외부 관리를 위해 Active Directory 또는 LDAP(AD/LDAP) 서비스 사용을 지원합니다. 외부 ID 공급자(IDP)를 구성하면 애플리케이션이 SILO에 액세스하기 전에 외부 IDP로 인증하는 통합 인증(SSO) 워크플로를 사용할 수 있습니다.",
  "SILO uses buckets to organize objects. A bucket is similar to a folder or directory in a filesystem, where each bucket can hold an arbitrary number of objects.":
    "SILO는 버킷을 사용하여 객체를 구성합니다. 버킷은 파일 시스템의 폴더 또는 디렉터리와 유사하며, 각 버킷에는 임의 개수의 객체를 저장할 수 있습니다.",
  "SILO uses Policy-Based Access Control (PBAC) to define the authorized actions and resources to which an authenticated user has access. Each policy describes one or more actions and conditions that outline the permissions of a user or group of users.":
    "SILO는 정책 기반 액세스 제어(PBAC)를 사용하여 인증된 사용자가 액세스할 수 있는 허용 작업 및 리소스를 정의합니다. 각 정책은 사용자 또는 사용자 그룹의 권한을 나타내는 하나 이상의 작업과 조건을 설명합니다.",
  "SILO VERSION": "SILO 버전",
  "Site Name": "사이트 이름",
  "Site:": "사이트:",
  Size: "크기",
  "Size:": "크기:",
  "Skip TLS Verification": "TLS 검증 건너뛰기",
  "something went wrong": "문제가 발생했습니다",
  "Something went wrong.": "문제가 발생했습니다.",
  "Sort by": "정렬 기준",
  "Specify the version of the Kafka cluster": "Kafka 클러스터 버전을 지정하세요",
  "Specify the version of the Kafka cluster e.g '2.2.0'":
    "Kafka 클러스터 버전을 지정하세요 (예: '2.2.0')",
  "Speed Test results:": "속도 테스트 결과:",
  Speedtest: "속도 테스트",
  "Speedtest in progress...": "속도 테스트 진행 중...",
  "Staging directory for undelivered messages e.g. '/home/events'":
    "미전달 메시지 임시 저장 디렉터리 (예: '/home/events')",
  "STANDARD_IA,REDUCED_REDUNDANCY etc": "STANDARD_IA, REDUCED_REDUNDANCY 등",
  Start: "시작",
  "Start Health Report": "상태 보고서 시작",
  "Start Logs": "로그 시작",
  "Start Profiling": "프로파일링 시작",
  "Start Time:": "시작 시간:",
  "Start typing to filter objects in the bucket":
    "입력하여 버킷 내 객체를 필터링하세요",
  "Start typing to filter versions of {file}":
    "입력하여 {file}의 버전을 필터링하세요",
  "Start typing to search for a Policy": "입력하여 정책을 검색하세요",
  "Start typing to search for Groups": "입력하여 그룹을 검색하세요",
  Statements: "Statement",
  Status: "상태",
  "Status Code": "상태 코드",
  Stop: "중지",
  "Stop Logs": "로그 중지",
  "Stop Profiling": "프로파일링 중지",
  Storage: "스토리지",
  "Storage Class": "스토리지 클래스",
  Streaming: "스트리밍",
  "Streaming async": "스트리밍 비동기 게시",
  "Streaming Cluster ID": "스트리밍 클러스터 ID",
  "Streaming max publish ACKS in flight":
    "스트리밍 미확인(In-flight) 게시 ACK 최대 수",
  Subject: "Subject",
  "Subscribe To Bucket Events": "버킷 이벤트 구독",
  "Subscribe to Event": "이벤트 구독",
  Success: "성공",
  "Successfully deleted.": "삭제되었습니다.",
  "Successfully updated the password for the user {user}.":
    "사용자 {user}의 비밀번호가 업데이트되었습니다.",
  "Successfully updated the password.": "비밀번호가 업데이트되었습니다.",
  Suffix: "접미사",
  Summary: "요약",
  "Supported API endpoints": "지원되는 API 엔드포인트",
  Suspended: "일시 중단됨",
  Synced: "동기화됨",
  Synchronous: "동기",
  "System Health Info": "시스템 상태 정보",
  Table: "테이블",
  "Tag for: {object}": "태그: {object}",
  "Tag Key": "태그 키",
  "Tag Label": "태그 값",
  "Tag Value": "태그 값",
  Tags: "태그",
  "Tags for: {object}": "{object}의 태그",
  "Tags:": "태그:",
  "Target Bucket": "대상 버킷",
  "Target URL": "대상 URL",
  "The bucket selected in this deployment acts as the “source” while the configured remote deployment acts as the “target”.":
    "이 배포에서 선택한 버킷은 “원본” 역할을 하며, 구성된 원격 배포는 “대상” 역할을 합니다.",
  "The file must be valid and  should have valid config values":
    "파일 형식이 올바르고 유효한 구성 값을 포함해야 합니다",
  "The file you are trying to download has a long name.":
    "다운로드하려는 파일의 이름이 너무 깁니다.",
  "The following Bucket features will NOT be replicated":
    "다음 버킷 기능은 복제되지 않습니다",
  "The following changes are replicated to all other sites":
    "다음 변경 사항은 다른 모든 사이트로 복제됩니다",
  "The following URL lets you share this object without requiring a login.":
    "다음 URL을 사용하면 로그인 없이 이 객체를 공유할 수 있습니다.",
  "The current version of this object is a delete marker and cannot be shared.":
    "이 객체의 현재 버전은 삭제 마커이므로 공유할 수 없습니다.",
  "The selected object version could not be found. Refresh the object list and try again.":
    "선택한 객체 버전을 찾을 수 없습니다. 객체 목록을 새로고침한 후 다시 시도하세요.",
  "This server does not expose object versions; only the current object can be shared.":
    "이 서버는 객체 버전을 노출하지 않으므로 현재 객체만 공유할 수 있습니다.",
  "The instance needs to be restarted for configuration changes to take effect.":
    "구성 변경 사항을 적용하려면 인스턴스를 다시 시작해야 합니다.",
  "The MinIO name is used here solely to identify the origin of the source code and to describe compatibility — {notice}.":
    "여기에서 MinIO 이름은 소스 코드의 출처를 밝히고 호환성을 설명하기 위해서만 사용됩니다 — {notice}.",
  "The selected users were added to the following groups.":
    "선택한 사용자가 다음 그룹에 추가되었습니다.",
  "The server is restarting.": "서버가 다시 시작되는 중입니다.",
  "The URL expires automatically at the earlier of your configured time ({time}) or the expiration of your current web session.":
    "이 URL은 설정한 시간({time}) 또는 현재 웹 세션 만료 시간 중 더 이른 시점에 자동으로 만료됩니다.",
  "There are no Configurations yet.": "아직 구성이 없습니다.",
  "There are no endpoints yet.": "아직 엔드포인트가 없습니다.",
  "There are no Groups with this Policy associated yet.":
    "아직 이 정책이 연결된 그룹이 없습니다.",
  "There are no Groups yet.": "아직 그룹이 없습니다.",
  "There are no Policies yet.": "아직 정책이 없습니다.",
  "There are no tags for this object": "이 객체에는 태그가 없습니다",
  "There are no User Access Keys yet.": "아직 사용자 액세스 키가 없습니다.",
  "There are no Users with this Policy associated yet.":
    "아직 이 정책이 연결된 사용자가 없습니다.",
  "There are no Users yet.": "아직 사용자가 없습니다.",
  "There is no information with this criteria":
    "해당 조건과 일치하는 정보가 없습니다",
  "There was an error": "오류가 발생했습니다",
  "There was an error creating a Policy ": "정책 생성 중 오류가 발생했습니다",
  "There was an error creating a Policy: {details}. Please check Policy syntax.":
    "정책 생성 중 오류가 발생했습니다: {details}. 정책 구문을 확인하세요.",
  "There was an error deleting the tier": "계층 삭제 중 오류가 발생했습니다",
  "There was an error retrieving tier information":
    "계층 정보를 가져오는 중 오류가 발생했습니다",
  "There was an error updating the Policy ":
    "정책 업데이트 중 오류가 발생했습니다",
  "There was an error updating the Policy: {details}. Please check Policy syntax.":
    "정책 업데이트 중 오류가 발생했습니다: {details}. 정책 구문을 확인하세요.",
  "These features are unavailable in a single-disk setup.":
    "이 기능들은 단일 디스크 구성에서는 사용할 수 없습니다.",
  "This action is irreversible.": "이 작업은 되돌릴 수 없습니다.",
  "This can cause issues on Windows Systems by trimming the file name after download.":
    "이로 인해 Windows 시스템에서 다운로드 후 파일 이름이 잘리는 문제가 발생할 수 있습니다.",
  "This configuration cannot be deleted using this module as this was set using OpenID environment variables.":
    "이 구성은 OpenID 환경 변수를 사용하여 설정되었으므로 이 모듈에서 삭제할 수 없습니다.",
  "this Console": "이 콘솔",
  "This feature allows multiple independent SILO sites (or clusters) that are using the same external IDentity Provider (IDP) to be configured as replicas. In this situation the set of replica sites are referred to as peer sites or just sites.":
    "이 기능을 사용하면 동일한 외부 ID 공급자(IDP)를 사용하는 여러 독립 SILO 사이트(또는 클러스터)를 복제본으로 구성할 수 있습니다. 이 경우 복제본 사이트 집합을 피어 사이트 또는 단순히 사이트라고 합니다.",
  "This feature is not available for a single-disk setup.":
    "이 기능은 단일 디스크 구성에서는 사용할 수 없습니다.",
  "This feature is not available.": "이 기능은 사용할 수 없습니다.",
  "This field is required": "이 필드는 필수입니다",
  "This is a File Preview for the first {count} pages of the document, if you wish to work with the full document please download instead.":
    "문서의 처음 {count}페이지에 대한 파일 미리보기입니다. 전체 문서를 확인하려면 다운로드하세요.",
  "This location is empty": "이 위치가 비어 있습니다",
  "This location is empty, please try uploading a new file":
    "이 위치가 비어 있습니다. 새 파일을 업로드해 보세요",
  "This Site": "이 사이트",
  "This site/cluster": "이 사이트/클러스터",
  "This Usage value is comparable to {command} which represents the size of all object versions that exist in the buckets.":
    "이 사용량 값은 버킷에 존재하는 모든 객체 버전의 크기를 나타내는 {command}와(과) 유사합니다.",
  "This value is set from the {env} environment variable":
    "이 값은 {env} 환경 변수에서 설정됩니다",
  "This value is set from the {name} environment variable":
    "이 값은 {name} 환경 변수에서 설정됩니다",
  "This will be displayed only once. It cannot be recovered.":
    "이 내용은 한 번만 표시되며 복구할 수 없습니다.",
  "This will change your Console password. Please note your new password down, as it will be required to log into Console after this session.":
    "콘솔 비밀번호가 변경됩니다. 이 세션 이후 콘솔에 로그인할 때 필요하므로 새 비밀번호를 기록해 두세요.",
  "This will remove the object as well as all of its versions,":
    "이 작업은 해당 객체와 모든 버전을 삭제합니다.",
  "This will remove the objects as well as all of their versions,":
    "이 작업은 해당 객체들과 모든 버전을 삭제합니다.",
  Tier: "계층",
  "Tier Name": "계층 이름",
  "Tier Types": "계층 유형",
  "Tiers are used by the SILO Object Lifecycle Management which allows creating rules for time or date based automatic transition or expiry of objects. For object transition, SILO automatically moves the object to a configured remote storage tier.":
    "계층은 SILO 객체 수명 주기 관리에서 시간 또는 날짜를 기준으로 객체를 자동 전환하거나 만료시키는 규칙을 만들 때 사용됩니다. 객체 전환 시 SILO는 구성된 원격 스토리지 계층으로 객체를 자동 이동합니다.",
  "Time duration between scanner cycles, defaults to '1m'":
    "스캐너 주기 간 시간 간격 (기본값: '1m')",
  "Time to Response NS": "응답 시간(ns)",
  Timestamp: "타임스탬프",
  "TLS Client Auth": "TLS 클라이언트 인증",
  "TLS skip verify": "TLS 검증 건너뛰기",
  "TLS Skip Verify": "TLS 검증 건너뛰기",
  "To allow Bucket access without credentials, use the {anonymous} setting":
    "자격 증명 없이 버킷 액세스를 허용하려면 {anonymous} 설정을 사용하세요",
  "To continue please type {phrase} in the box.":
    "계속하려면 입력란에 {phrase}을(를) 입력하세요.",
  "To enable this feature you need to enable versioning on the bucket before creation":
    "이 기능을 사용하려면 버킷을 생성할 때 버전 관리를 활성화해야 합니다",
  "To Tier": "대상 계층",
  "Today, {time}": "오늘, {time}",
  "Toggle Share URL between Console and object server URL. Change default with CONSOLE_SHARE_MINIO_URL environment variable":
    "공유 URL을 콘솔 URL과 객체 서버 URL 간에 전환합니다. 기본값은 CONSOLE_SHARE_MINIO_URL 환경 변수로 변경할 수 있습니다",
  Token: "토큰",
  "Toogle JSON": "JSON 보기 전환",
  "Toogle Share URL": "공유 URL 전환",
  Topic: "토픽",
  "Trace Results": "추적 결과",
  "trademark notice": "상표 공지",
  Transition: "전환",
  "Transition Days": "전환 일수",
  True: "예",
  "Trust server TLS without verification":
    "검증 없이 서버 TLS 인증서를 신뢰합니다",
  'Trust server TLS without verification, defaults to "on" (verify)':
    '검증 없이 서버 TLS 인증서를 신뢰합니다 (기본값: "on", 검증 수행)',
  Type: "유형",
  "Type New Password Again": "새 비밀번호 다시 입력",
  "Type of Lifecycle": "수명 주기 유형",
  "Types to profile:": "프로파일링할 유형:",
  "Unable to download widget data": "위젯 데이터를 다운로드할 수 없습니다",
  "Unable to download widget data - data not available":
    "위젯 데이터를 다운로드할 수 없습니다 - 데이터를 사용할 수 없습니다",
  "Under section 13 of the AGPL, the corresponding source for this running version is offered to every user who interacts with it over a network, at no charge.":
    "AGPL 제13조에 따라 네트워크를 통해 이 실행 버전과 상호 작용하는 모든 사용자에게 해당 버전의 대응 소스 코드가 무료로 제공됩니다.",
  "Understand which {policies} and {users} are authorized to access this Bucket.":
    "어떤 {policies} 및 {users}에게 이 버킷에 액세스할 수 있는 권한이 있는지 확인하세요.",
  "Unexpected response, download incomplete.":
    "예기치 않은 응답이 발생하여 다운로드가 완료되지 않았습니다.",
  Unhealthy: "비정상",
  "Unique descriptive string for this destination":
    "이 대상을 설명하는 고유한 문자열",
  "Unique ID for NATS streaming cluster": "NATS 스트리밍 클러스터의 고유 ID",
  "Update Credentials - {type} / {name}": "자격 증명 업데이트 - {type} / {name}",
  "Upload File": "파일 업로드",
  "Upload Files": "파일 업로드",
  "upload files to this bucket": "이 버킷에 파일 업로드",
  "Upload Folder": "폴더 업로드",
  "Upload is restricted.": "업로드가 제한되어 있습니다.",
  "Upload not allowed": "업로드가 허용되지 않습니다",
  "upload objects to this location": "이 위치에 객체 업로드",
  "Upstream copyright, authorship and license notices are retained in the repository's {credits} and {notice}. See the {attribution}.":
    "업스트림 저작권, 저작자 및 라이선스 고지는 저장소의 {credits} 및 {notice} 파일에 보존되어 있습니다. {attribution}를 참조하세요.",
  "upstream MinIO code": "업스트림 MinIO 코드",
  "Usage Data Age": "사용량 데이터 경과 시간",
  "Usage:": "사용량:",
  "Use Original Name": "원본 이름 사용",
  "Use SASL": "SASL 사용",
  "Use secure medium to share this key.":
    "이 키를 공유할 때는 안전한 매체를 사용하세요.",
  "Use TLS": "TLS 사용",
  "Used to confirm a non-idempotent action.":
    "비멱등적 작업을 확인하는 데 사용됩니다.",
  "User Access Keys": "사용자 액세스 키",
  "User Agent": "사용자 에이전트",
  "User Details - {user}": "사용자 세부 정보 - {user}",
  "User DN Search Base DN is required": "사용자 DN 검색 기준 DN은 필수입니다",
  "User DN Search Filter is required": "사용자 DN 검색 필터는 필수입니다",
  "User Mappings": "사용자 매핑",
  "User Name": "사용자 이름",
  "Username for SASL/PLAIN or SASL/SCRAM authentication":
    "SASL/PLAIN 또는 SASL/SCRAM 인증용 사용자 이름",
  "Users inherit access permissions to data and resources through the groups they belong to.":
    "사용자는 자신이 속한 그룹을 통해 데이터 및 리소스에 대한 액세스 권한을 상속합니다.",
  "Users with this Policy associated": "이 정책이 연결된 사용자",
  Validity: "유효 기간",
  "Validity:": "유효 기간:",
  Version: "버전",
  "Version ID:": "버전 ID:",
  "Versioning is required to enable {objectLocking} and {retention}.":
    "{objectLocking} 및 {retention}을 활성화하려면 버전 관리가 필요합니다.",
  "Versioning on Bucket": "버킷 버전 관리",
  "Versioning setting cannot be changed as cluster replication is enabled for this site.":
    "이 사이트에는 클러스터 복제가 활성화되어 있어 버전 관리 설정을 변경할 수 없습니다.",
  "Versioning Status": "버전 관리 상태",
  versions: {
    other: "버전",
  },
  Versions: {
    other: "버전",
  },
  "Versions:": "버전:",
  View: "보기",
  "View across sites": "전체 사이트 보기",
  "View Bucket Naming Rules": "버킷 명명 규칙 보기",
  "View env variable Webhook": "환경 변수 Webhook 보기",
  "view Objects in this bucket": "이 버킷의 객체 보기",
  "view Policy details": "정책 세부 정보 보기",
  "View Replication Status for a:": "다음 대상의 복제 상태 보기:",
  "view User details": "사용자 세부 정보 보기",
  "Visit the SILO website": "SILO 웹사이트 방문",
  "Volume or Bucket Name": "볼륨 또는 버킷 이름",
  "Volume/Bucket name cannot start with /":
    "볼륨/버킷 이름은 /로 시작할 수 없습니다",
  Warning: "경고",
  "Warning: One or more users selected has associated Access Keys.":
    "경고: 선택한 사용자 중 한 명 이상에게 연결된 액세스 키가 있습니다.",
  "Warning! The resulting file will contain server configuration information in plain text":
    "경고! 생성되는 파일에는 서버 구성 정보가 일반 텍스트로 포함됩니다",
  "We recommend to rename the file download":
    "다운로드 파일의 이름을 변경하는 것이 좋습니다",
  "Webhook server endpoint e.g. http://localhost:8080/silo/events":
    "Webhook 서버 엔드포인트 (예: http://localhost:8080/silo/events)",
  week: "주",
  weeks: {
    other: "주",
  },
  "What are Event Destinations?": "이벤트 대상이란 무엇인가요?",
  "Would you like to encrypt {object}?": "{object}을(를) 암호화하시겠습니까?",
  "Write Policy": "정책 작성",
  "Write these down, as this is the only time the secret will be displayed.":
    "시크릿은 지금 한 번만 표시되므로 반드시 기록해 두세요.",
  writeonly: "쓰기 전용",
  year: "년",
  years: {
    other: "년",
  },
  Years: "년",
  Yes: "예",
  "Yes, I am sure": "예, 확인했습니다",
  "You can add a comment to this setting": "이 설정에 설명을 추가할 수 있습니다",
  "You can add policies to the group by selecting it from the Groups view after creation. The Policy view lets you manage the assigned policies for the group.":
    "생성 후 그룹 보기에서 해당 그룹을 선택하여 정책을 추가할 수 있습니다. 정책 보기에서는 그룹에 할당된 정책을 관리할 수 있습니다.",
  "You can choose to {excludePrefixes} from versioning if Object Locking is not enabled.":
    "객체 잠금이 활성화되어 있지 않은 경우 버전 관리에서 {excludePrefixes}를 제외할 수 있습니다.",
  "You can download the the Health report JSON File.":
    "상태 보고서 JSON 파일을 다운로드할 수 있습니다.",
  "You can increase the maximum configuration time by setting the MINIO_STS_DURATION environment variable on all your nodes.":
    "모든 노드에서 MINIO_STS_DURATION 환경 변수를 설정하여 최대 구성 시간을 늘릴 수 있습니다.",
  "You can learn more at the {documentation}.":
    "자세한 내용은 {documentation}에서 확인할 수 있습니다.",
  "You can learn more at the {link}.":
    "자세한 내용은 {link}에서 확인할 수 있습니다.",
  "You can only enable {objectLocking} when first creating a bucket.":
    "{objectLocking}은 버킷을 처음 생성할 때만 활성화할 수 있습니다.",
  "You can reset your session by logging out and logging back in to the web UI.":
    "웹 UI에서 로그아웃한 후 다시 로그인하여 세션을 초기화할 수 있습니다.",
  "You can specify an optional JSON-formatted IAM policy to further restrict Access Key access to a subset of the actions and resources explicitly allowed for the parent user. Additional access beyond that of the parent user cannot be implemented through these policies.":
    "상위 사용자에게 명시적으로 허용된 작업 및 리소스의 하위 집합으로 액세스 키의 액세스를 추가 제한하기 위해 선택적 JSON 형식의 IAM 정책을 지정할 수 있습니다. 이러한 정책으로는 상위 사용자의 권한을 초과하는 추가 액세스를 부여할 수 없습니다.",
  "You can use '*' to match any character, '.' to signify a single character or '\\' to scape an special character (E.g. mybucket-*)":
    "'*'는 임의의 문자열, '.'은 단일 문자, '\\'는 특수 문자 이스케이프에 사용할 수 있습니다 (예: mybucket-*)",
  "You can use {mcShare} as an alternative to this UI, where the session length does not limit the URL validity.":
    "이 UI 대신 {mcShare}를 사용할 수 있으며, 이 경우 세션 기간이 URL 유효 기간을 제한하지 않습니다.",
  "You cannot delete the currently logged in User":
    "현재 로그인한 사용자는 삭제할 수 없습니다",
  "You cannot enable or disable the currently logged in User":
    "현재 로그인한 사용자는 활성화하거나 비활성화할 수 없습니다",
  "You cannot modify the optional Access Key IAM policy after saving.":
    "저장 후에는 선택적 액세스 키 IAM 정책을 수정할 수 없습니다.",
  "You may only have write access on a limited set of subpaths within this path. Please carefully review your User permissions to understand the paths to which you may write.":
    "이 경로 내 일부 제한된 하위 경로에 대해서만 쓰기 권한이 있을 수 있습니다. 쓸 수 있는 경로를 확인하려면 사용자 권한을 주의 깊게 검토하세요.",
  "You must apply a valid name to the bucket":
    "버킷에 유효한 이름을 지정해야 합니다",
  "You must disable Object Locking before Versioning can be disabled":
    "버전 관리를 비활성화하려면 먼저 객체 잠금을 비활성화해야 합니다",
  "You must disable Retention before Object Locking can be disabled":
    "객체 잠금을 비활성화하려면 먼저 보존을 비활성화해야 합니다",
  "You need to select at least one group to assign":
    "할당할 그룹을 하나 이상 선택해야 합니다",
  "You require additional permissions in order to {name}. Please ask your SILO administrator to grant you {scopes} permission in order to {name}.":
    "{name} 작업을 수행하려면 추가 권한이 필요합니다. SILO 관리자에게 {name}에 필요한 {scopes} 권한을 부여해 달라고 요청하세요.",
  "You require additional permissions in order to {name}. Please ask your SILO administrator to grant you {scopes} permissions in order to {name}.":
    "{name} 작업을 수행하려면 추가 권한이 필요합니다. SILO 관리자에게 {name}에 필요한 {scopes} 권한을 부여해 달라고 요청하세요.",
  "You require additional permissions in order to create a new Tier. Please ask your SILO administrator to grant you {permission} permission in order to create a Tier.":
    "새 계층을 생성하려면 추가 권한이 필요합니다. 계층을 생성하려면 SILO 관리자에게 {permission} 권한을 부여해 달라고 요청하세요.",
  "File is empty": "파일이 비어 있습니다",
  "Invalid UTF-8 or binary content": "유효하지 않은 UTF-8 또는 바이너리 콘텐츠",
  "Loading text preview…": "텍스트 미리보기를 불러오는 중…",
  "Object not found or changed": "객체를 찾을 수 없거나 변경되었습니다",
  "Text preview content": "텍스트 미리보기 콘텐츠",
  "Text preview failed": "텍스트 미리보기 실패",
  "Text preview forbidden": "텍스트 미리보기 권한 없음",
  "The object could not be found or changed while the preview was loading.":
    "미리보기를 불러오는 동안 객체를 찾을 수 없거나 변경되었습니다.",
  "The text preview could not be loaded because of a network or server error.":
    "네트워크 또는 서버 오류로 인해 텍스트 미리보기를 불러올 수 없습니다.",
  "This object is not valid UTF-8 text or contains binary data. Download it to inspect the original bytes.":
    "이 객체는 유효한 UTF-8 텍스트가 아니거나 바이너리 데이터를 포함하고 있습니다. 원본 바이트를 확인하려면 다운로드하세요.",
  "You do not have permission to preview this object.":
    "이 객체를 미리 볼 수 있는 권한이 없습니다.",
  Trademark: "상표",
  License: "라이선스",
  "Corresponding source for this build": "이 빌드에 대응하는 소스 코드",
  "The exact corresponding source is not available for this build: {reason}. See the NOTICE for how to obtain it.":
    "이 빌드에 대한 정확한 대응 소스 코드를 사용할 수 없습니다: {reason}. 획득 방법은 NOTICE를 참조하세요.",
  "Source: not available for this build":
    "소스: 이 빌드에서는 사용할 수 없습니다",
  "Items per page": "페이지당 항목 수",
  "First page": "첫 페이지",
  "Previous page": "이전 페이지",
  "Next page": "다음 페이지",
  "{count} items in total": "총 {count}개 항목",
  "Page {page} · {count} on this page": "{page}페이지 · 이 페이지에 {count}개",
  "Sorting, filtering and select all apply to this page only.":
    "정렬, 필터링 및 모두 선택은 현재 페이지에만 적용됩니다.",
  "No objects match the filter": "필터와 일치하는 객체가 없습니다",
  "No objects on this page match the filter":
    "이 페이지에서 필터와 일치하는 객체가 없습니다",
  "Showing the first {count} entries; the listing stopped at the row or time limit.":
    "처음 {count}개 항목을 표시합니다. 행 또는 시간 제한에 도달하여 목록 조회가 중지되었습니다.",
  "Start typing to filter objects on this page":
    "입력하여 이 페이지의 객체를 필터링하세요",
  "Lists and tabs": "목록 및 탭",
  "Move through rows with the pointer or keyboard. Arrow keys focus tabs; Enter or Space opens them.":
    "포인터 또는 키보드로 행을 이동합니다. 화살표 키로 탭에 포커스하고 Enter 또는 Space 키로 엽니다.",
  "Browse and select stored objects.": "저장된 객체를 탐색하고 선택합니다.",
  "Review stored object versions.": "저장된 객체 버전을 검토합니다.",
  "Manage bucket settings.": "버킷 설정을 관리합니다.",
  "Compact section tabs": "컴팩트 섹션 탭",
  "Storage and object usage": "스토리지 및 객체 사용량",
  "Recent storage activity": "최근 스토리지 활동",
  "Example buckets": "예시 버킷",
  "Select all objects": "모든 객체 선택",
  Select: "선택",
  Settings: "설정",
  Overview: "개요",
  Activity: "활동",
  "No matching results": "일치하는 결과가 없습니다",
  "Try a different search or clear the filters to see all items.":
    "다른 검색어를 입력하거나 필터를 지워 모든 항목을 확인하세요.",
  "Clear filters": "필터 지우기",
  "No users yet": "아직 사용자가 없습니다",
  "Users authenticate with an access key and secret key, and receive permissions through policies and groups.":
    "사용자는 액세스 키와 비밀 키로 인증하며 정책 및 그룹을 통해 권한을 부여받습니다.",
  "Create user": "사용자 생성",
  "No access keys yet": "아직 액세스 키가 없습니다",
  "Access keys let applications connect with the permissions of your account.":
    "액세스 키를 사용하면 애플리케이션이 계정 권한으로 연결할 수 있습니다.",
  "Access keys let applications connect with the permissions assigned to this user.":
    "액세스 키를 사용하면 애플리케이션이 이 사용자에게 할당된 권한으로 연결할 수 있습니다.",
  "No groups assigned": "할당된 그룹 없음",
  "Add this user to a group to share its access policies.":
    "이 사용자를 그룹에 추가하여 그룹의 액세스 정책을 공유하세요.",
  "No policies assigned": "할당된 정책 없음",
  "Policies define which actions and resources this user can access.":
    "정책은 이 사용자가 액세스할 수 있는 작업과 리소스를 정의합니다.",
  "No members yet": "아직 구성원이 없습니다",
  "Add users to this group so they inherit its policies.":
    "이 그룹에 사용자를 추가하여 그룹의 정책을 상속받도록 하세요.",
  "Policies attached to this group apply to all its members.":
    "이 그룹에 연결된 정책은 모든 구성원에게 적용됩니다.",
  "No encryption keys yet": "아직 암호화 키가 없습니다",
  "Create a key to encrypt objects with the configured key management service.":
    "구성된 키 관리 서비스로 객체를 암호화할 키를 생성하세요.",
  "No groups yet": "아직 그룹이 없습니다",
  "Groups let users share the same access policies.":
    "그룹을 사용하면 여러 사용자가 동일한 액세스 정책을 공유할 수 있습니다.",
  "No event destinations yet": "아직 이벤트 대상이 없습니다",
  "Connect an external service to receive bucket and object notifications.":
    "버킷 및 객체 알림을 수신하려면 외부 서비스를 연결하세요.",
  "No storage tiers yet": "아직 스토리지 계층이 없습니다",
  "Connect remote storage to transition objects using lifecycle rules.":
    "수명 주기 규칙을 사용하여 객체를 전환하려면 원격 스토리지를 연결하세요.",
  "No event subscriptions yet": "아직 이벤트 구독이 없습니다",
  "Subscribe this bucket to send object events to an event destination.":
    "객체 이벤트를 이벤트 대상으로 전송하려면 이 버킷을 구독하세요.",
  "No replication rules yet": "아직 복제 규칙이 없습니다",
  "Replicate objects from this bucket to a destination bucket.":
    "이 버킷의 객체를 대상 버킷으로 복제합니다.",
  "No lifecycle rules yet": "아직 수명 주기 규칙이 없습니다",
  "Create rules to expire objects or transition them to remote storage.":
    "객체를 만료시키거나 원격 스토리지로 전환하는 규칙을 생성하세요.",
  "No anonymous access rules": "익명 액세스 규칙 없음",
  "This bucket has no prefix rules for access without credentials.":
    "이 버킷에는 자격 증명 없는 액세스를 위한 접두사 규칙이 없습니다.",
  "No policies grant access": "액세스를 허용하는 정책 없음",
  "No listed policy currently grants access to this bucket.":
    "현재 나열된 정책 중 이 버킷에 대한 액세스를 허용하는 정책이 없습니다.",
  "No users have access": "액세스 권한이 있는 사용자 없음",
  "No listed user currently has a policy granting access to this bucket.":
    "현재 나열된 사용자 중 이 버킷에 대한 액세스 권한을 부여받은 사용자가 없습니다.",
  "View Policies": "정책 보기",
  "View Users": "사용자 보기",
  "Unable to load replication sites": "복제 사이트를 불러올 수 없습니다",
  "No replication sites yet": "아직 복제 사이트가 없습니다",
  "Refresh to try loading the configured sites again.":
    "새로고침하여 구성된 사이트를 다시 불러와 보세요.",
  "Connect independent SILO sites to replicate their data and identity configuration.":
    "독립 SILO 사이트를 연결하여 데이터 및 ID 구성을 복제하세요.",
  "Waiting for logs": "로그 대기 중",
  "Logs are not running": "로그가 실행 중이 아닙니다",
  "New log entries will appear here as the server emits them.":
    "서버에서 로그를 생성하면 새 로그 항목이 여기에 표시됩니다.",
  "Choose the nodes and log types, then start logs to see server activity.":
    "노드와 로그 유형을 선택한 다음 로그를 시작하여 서버 활동을 확인하세요.",
  "Waiting for trace events": "추적 이벤트 대기 중",
  "Trace is not running": "추적이 실행 중이 아닙니다",
  "Requests matching the selected calls and filters will appear here.":
    "선택한 호출 및 필터와 일치하는 요청이 여기에 표시됩니다.",
  "Choose the calls and filters, then start tracing to inspect live requests.":
    "호출과 필터를 선택한 다음 추적을 시작하여 실시간 요청을 검사하세요.",
  "{count} node": "{count}개 노드",
  "{count} nodes": {
    other: "{count}개 노드",
  },
  "{count} drive": "{count}개 드라이브",
  "{count} drives": {
    other: "{count}개 드라이브",
  },
  "Quota: {quota}": "할당량: {quota}",
  "Open bucket {name}": "버킷 {name} 열기",
  "Recent buckets": "최근 버킷",
  "Read and write": "읽기 및 쓰기",
  "Read only": "읽기 전용",
  "Write only": "쓰기 전용",
  "Created {date}": "생성일 {date}",
  "{count} objects": "{count}개 객체",
  "Bucket actions": "버킷 작업",
  "Open menu": "메뉴 열기",
  "Page actions": "페이지 작업",
  "Selected actions": "선택 항목 작업",
  "Parent paths": "상위 경로",
  "create Groups": "그룹 생성",
  "view Group details": "그룹 세부 정보 보기",
  "configure event destinations": "이벤트 대상 구성",
  "update Tier credentials": "계층 자격 증명 업데이트",
  "delete Tiers": "계층 삭제",
  "manage Access Keys": "액세스 키 관리",
};

export default messages;
