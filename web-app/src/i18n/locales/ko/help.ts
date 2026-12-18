// Copyright (c) 2026 Pigsty
// SPDX-License-Identifier: AGPL-3.0-or-later
// AI-assisted translation; see ../../README.md for review and maintenance.

import type { Dictionary } from "../../catalog";

const messages: Dictionary = {
  "### Users\n\nA SILO user consists of a unique access key (username) and corresponding secret key (password). Clients must authenticate their identity by specifying both a valid access key (username) and the corresponding secret key (password) of an existing SILO user.\n\nGroups provide a simplified method for managing shared permissions among users with common access patterns and workloads.\n\nUsers inherit access permissions to data and resources through the groups they belong to.\n\nSILO uses Policy-Based Access Control (PBAC) to define the authorized actions and resources to which an authenticated user has access. Each policy describes one or more actions and conditions that outline the permissions of a user or group of users.\n\nEach user can access only those resources and operations which are explicitly granted by the built-in role. SILO denies access to any other resource or action by default.":
    "### 사용자\n\nSILO 사용자는 고유한 액세스 키(사용자 이름)와 이에 대응하는 비밀 키(비밀번호)로 구성됩니다. 클라이언트는 기존 SILO 사용자의 유효한 액세스 키(사용자 이름)와 해당 비밀 키(비밀번호)를 모두 지정하여 ID를 인증해야 합니다.\n\n그룹은 액세스 패턴과 워크로드가 유사한 사용자 간에 공유 권한을 간편하게 관리할 수 있는 방법을 제공합니다.\n\n사용자는 소속된 그룹을 통해 데이터 및 리소스에 대한 액세스 권한을 상속받습니다.\n\nSILO는 정책 기반 액세스 제어(PBAC)를 사용하여 인증된 사용자가 액세스할 수 있는 허용된 작업과 리소스를 정의합니다. 각 정책은 사용자 또는 사용자 그룹의 권한을 규정하는 하나 이상의 작업과 조건을 설명합니다.\n\n각 사용자는 기본 제공 역할에서 명시적으로 부여된 리소스 및 작업에만 액세스할 수 있습니다. SILO는 기본적으로 다른 모든 리소스나 작업에 대한 액세스를 거부합니다.",
  "### IAM policies\n\nSILO uses Policy-Based Access Control (PBAC) to define the authorized actions and resources to which an authenticated user has access. Each policy describes one or more actions and conditions that outline the permissions of a user or group of users.\n\nSILO PBAC is built for compatibility with AWS IAM policy syntax, structure, and behavior. The SILO documentation makes a best-effort to cover IAM-specific behavior and functionality. Consider deferring to the IAM documentation for more complete documentation on AWS IAM-specific topics.":
    "### IAM 정책\n\nSILO는 정책 기반 액세스 제어(PBAC)를 사용하여 인증된 사용자가 액세스할 수 있는 허용된 작업과 리소스를 정의합니다. 각 정책은 사용자 또는 사용자 그룹의 권한을 규정하는 하나 이상의 작업과 조건을 설명합니다.\n\nSILO PBAC는 AWS IAM 정책 구문, 구조 및 동작과 호환되도록 구축되었습니다. SILO 문서는 IAM 관련 동작과 기능을 최대한 다루고 있으며, AWS IAM 고유 주제에 대한 보다 자세한 내용은 AWS IAM 공식 문서를 참조하시기 바랍니다.",
  "### Access keys\n\nSILO access keys are child identities of an authenticated SILO user, including externally managed identities. Each access key inherits its privileges based on the policies attached to it’s parent user or those groups in which the parent user has membership. Access Keys also support an optional inline policy which further restricts access to a subset of actions and resources available to the parent user.":
    "### 액세스 키\n\nSILO 액세스 키는 외부에서 관리되는 자격 증명을 포함하여 인증된 SILO 사용자의 하위 자격 증명입니다. 각 액세스 키는 상위 사용자에게 연결된 정책이나 상위 사용자가 속한 그룹의 정책에 따라 권한을 상속받습니다. 또한 액세스 키는 상위 사용자에게 허용된 작업 및 리소스의 일부로 액세스를 추가로 제한하는 선택적 인라인 정책을 지원합니다.",
  "### Event destinations\n\nSILO bucket notifications allow administrators to send notifications to supported external services on certain object or bucket events. SILO supports bucket and object-level S3 events similar to the Amazon S3 Event Notifications.":
    "### 이벤트 대상\n\nSILO 버킷 알림을 사용하면 관리자가 특정 객체 또는 버킷 이벤트 발생 시 지원되는 외부 서비스로 알림을 보낼 수 있습니다. SILO는 Amazon S3 이벤트 알림과 유사한 버킷 및 객체 수준의 S3 이벤트를 지원합니다.",
  "### Inspect examples\n\nDownload object metadata or constituent parts from the drives as a ZIP archive. Enable **Encrypt** to protect the downloaded archive; save the decryption key when it is shown.\n\n- **Object metadata:** Volume/Bucket `test-bucket`, Path `test*/xl.meta`.\n- **Object parts:** Volume/Bucket `test-bucket`, Path `test*/*/part.*`.\n- **Recursive prefix:** Volume/Bucket `test-bucket`, Path `test/**`.\n\n**Caution:** Recursive inspection can be expensive. Limit the bucket and path before starting; use recursive patterns only when necessary.":
    "### 검사 예제\n\n드라이브에서 객체 메타데이터 또는 구성 파트를 ZIP 아카이브로 다운로드합니다. 다운로드한 아카이브를 보호하려면 **암호화**를 활성화하고, 표시되는 복호화 키를 반드시 저장하세요.\n\n- **객체 메타데이터:** 볼륨/버킷 `test-bucket`, 경로 `test*/xl.meta`\n- **객체 파트:** 볼륨/버킷 `test-bucket`, 경로 `test*/*/part.*`\n- **재귀 접두사:** 볼륨/버킷 `test-bucket`, 경로 `test/**`\n\n**주의:** 재귀 검사는 부하가 클 수 있습니다. 시작 전에 버킷과 경로를 제한하고, 재귀 패턴은 필요한 경우에만 사용하세요.",
  Troubleshooting: "문제 해결",
  "Need more help?  Check out additional Troubleshooting options":
    "추가 도움이 필요하신가요? 추가 문제 해결 옵션을 확인해 보세요",
  "Identity and Access Management": "ID 및 액세스 관리",
  "SILO uses Policy-Based Access Control (PBAC) to define the authorized actions and resources to which an authenticated user has access.":
    "SILO는 정책 기반 액세스 제어(PBAC)를 사용하여 인증된 사용자가 액세스할 수 있는 허용된 작업과 리소스를 정의합니다.",
  "Policy based access control": "정책 기반 액세스 제어",
  "Learn how Policy-Based Access Control (PBAC)  is used to define the authorized actions and resources  to which an authenticated user has access":
    "정책 기반 액세스 제어(PBAC)를 사용하여 인증된 사용자가 액세스할 수 있는 허용된 작업과 리소스를 정의하는 방법을 알아보세요",
  "OpenID Connect Access Management": "OpenID Connect 액세스 관리",
  "Learn more about connecting SILO to OpenID for access management.":
    "액세스 관리를 위해 SILO를 OpenID에 연결하는 방법을 자세히 알아보세요.",
  "MinIO Identity and Access Management: Part 1 - Overview And Modification of Built In Policies":
    "MinIO ID 및 액세스 관리: 1부 - 기본 제공 정책 개요 및 수정",
  "This video introduces MinIO IAM policies, including an overview of the built-in policies, and how to create and remove a policy.":
    "이 동영상에서는 기본 제공 정책 개요와 정책 생성 및 제거 방법을 포함하여 MinIO IAM 정책을 소개합니다.",
  "MinIO Identity and Access Management: Part 4 - Lab - Setting Up Users, Groups, and Policies":
    "MinIO ID 및 액세스 관리: 4부 - 실습 - 사용자, 그룹 및 정책 설정",
  "This Lab video demonstrates setting up identity and access management based Users, Groups and Policies. ":
    "이 실습 동영상에서는 사용자, 그룹 및 정책을 기반으로 ID 및 액세스 관리를 설정하는 방법을 보여줍니다.",
  "MinIO Identity and Access Management: Part 5 - Lab - Creating A Custom Policy":
    "MinIO ID 및 액세스 관리: 5부 - 실습 - 사용자 지정 정책 생성",
  "This Lab video demonstrates creating custom IAM policies.":
    "이 실습 동영상에서는 사용자 지정 IAM 정책을 생성하는 방법을 보여줍니다.",
  "MinIO Identity and Access Management: Part 6 - Lab - Interfacing With OpenID and LDAP":
    "MinIO ID 및 액세스 관리: 6부 - 실습 - OpenID 및 LDAP 연동",
  "This Lab video demonstrates interfacing with OpenID and LDAP. ":
    "이 실습 동영상에서는 OpenID 및 LDAP와 연동하는 방법을 보여줍니다.",
  "# Bucket \n A bucket is similar to a folder or directory in a filesystem, where each bucket can hold an arbitrary number of objects.":
    "# 버킷 \n 버킷은 파일 시스템의 폴더 또는 디렉터리와 유사하며, 각 버킷에는 임의의 수의 객체를 저장할 수 있습니다.",
  "Bucket Versioning": "버킷 버전 관리",
  "SILO supports keeping multiple “versions” of an object in a single bucket. SILO versioning protects from unintended overwrites and deletions while providing support for “undoing” a write operation.":
    "SILO는 단일 버킷에 객체의 여러 “버전”을 유지하는 기능을 지원합니다. SILO 버전 관리는 의도하지 않은 덮어쓰기와 삭제로부터 보호하는 동시에 쓰기 작업을 “실행 취소”할 수 있도록 지원합니다.",
  Buckets: "버킷",
  "Learn about using Console to create and manage Buckets with SILO":
    "SILO 콘솔을 사용하여 버킷을 생성하고 관리하는 방법을 알아보세요",
  "Creating Buckets and Users through the MinIO Console":
    "MinIO 콘솔을 통해 버킷 및 사용자 생성",
  "Learn how to manage your storage buckets and objects with a hands-on introduction to the MinIO Console and SDKs.":
    "MinIO 콘솔과 SDK에 대한 실습 가이드를 통해 스토리지 버킷과 객체를 관리하는 방법을 알아보세요.",
  "Console Introduction - Add a Bucket and a User":
    "콘솔 소개 - 버킷 및 사용자 추가",
  "This session shows how to create AWS S3 buckets and users with MinIO Console.":
    "이 세션에서는 MinIO 콘솔을 사용하여 AWS S3 버킷과 사용자를 생성하는 방법을 보여줍니다.",
  "Object Locking and Retention": "객체 잠금 및 보존",
  "In this video we talk about object retention, WORM (Write Once Read Many), as well as duration based and legal holds.":
    "이 동영상에서는 객체 보존, WORM(Write Once Read Many), 기간 기반 보존 및 법적 보존에 대해 설명합니다.",
  "Object Locking and Retention Lab": "객체 잠금 및 보존 실습",
  "This lab demonstrates creation and removal of both bucket and object specific retention, compliance, and legal holds. ":
    "이 실습에서는 버킷 및 객체별 보존, 규정 준수, 법적 보존을 생성하고 제거하는 방법을 보여줍니다.",
  "Versioning and Lifecycle Management": "버전 관리 및 수명 주기 관리",
  "In this video, we will focus on versioning and lifecycle management.":
    "이 동영상에서는 버전 관리와 수명 주기 관리를 중점적으로 다룹니다.",
  Versioning: "버전 관리",
  "Learn how Versioning gives access to the full history of an object from its creation through each update.":
    "버전 관리를 통해 객체의 생성부터 각 업데이트까지의 전체 기록에 액세스하는 방법을 알아보세요.",
  "Learn how versioning protects your data from unintended overwrites and deletions":
    "버전 관리가 의도하지 않은 덮어쓰기와 삭제로부터 데이터를 보호하는 방법을 알아보세요",
  "Learn how to create and manage Buckets":
    "버킷을 생성하고 관리하는 방법을 알아보세요",
  "In this video, we will focus on versioning  and lifecycle management.":
    "이 동영상에서는 버전 관리와 수명 주기 관리를 중점적으로 다룹니다.",
  "Policy Document Structure": "정책 문서 구조",
  "SILO policy documents use the same schema as AWS IAM Policy documents. See policy templates and allowed S3 Policy actions and condition keys in our docs.":
    "SILO 정책 문서는 AWS IAM 정책 문서와 동일한 스키마를 사용합니다. 정책 템플릿 및 허용되는 S3 정책 작업과 조건 키는 문서를 참조하세요.",
  "Access Keys": "액세스 키",
  "Access Keys support providing applications authentication credentials which inherit permissions from the “parent” user.":
    "액세스 키는 “상위” 사용자로부터 권한을 상속받는 애플리케이션 인증 자격 증명을 제공하는 데 사용됩니다.",
  "Policy Variables": "정책 변수",
  "SILO supports using policy variables for automatically substituting context from the authenticated user and/or the operation into the user’s assigned policy or policies.":
    "SILO는 인증된 사용자 및/또는 작업의 컨텍스트를 사용자에게 할당된 정책에 자동으로 치환하는 정책 변수를 지원합니다.",
  "Admin Policy Action Keys": "관리자 정책 작업 키",
  "See actions supported in defining policies for SILO admin operations. These actions are only valid for SILO deployments and are not intended for use with other S3-compatible services.":
    "SILO 관리자 작업에 대한 정책을 정의할 때 지원되는 작업을 확인하세요. 이러한 작업은 SILO 배포에서만 유효하며 다른 S3 호환 서비스에서는 사용할 수 없습니다.",
  "Admin Policy Condition Keys": "관리자 정책 조건 키",
  "See which conditions SILO supports for use with defining policies for admin actions.":
    "관리자 작업에 대한 정책을 정의할 때 SILO가 지원하는 조건을 확인하세요.",
  "Supported S3 Policy Condition Keys": "지원되는 S3 정책 조건 키",
  "SILO policy documents support IAM conditional statements.":
    "SILO 정책 문서는 IAM 조건문을 지원합니다.",
  "Supported S3 Policy Actions": "지원되는 S3 정책 작업",
  "SILO policy documents support a subset of IAM S3 Action keys.":
    "SILO 정책 문서는 IAM S3 작업 키의 하위 집합을 지원합니다.",
  "MinIO Identity and Access Management: Part 2 - Using IDP to Manage Users And Groups":
    "MinIO ID 및 액세스 관리: 2부 - IDP를 사용한 사용자 및 그룹 관리",
  "This video discusses Users and Groups, and how policies can be applied to them to enable specific permissions.":
    "이 동영상에서는 사용자와 그룹, 그리고 특정 권한을 활성화하기 위해 정책을 적용하는 방법을 다룹니다.",
  "SILO versioning protects from unintended overwrites and deletions while providing support for “undoing” a write operation.":
    "SILO 버전 관리는 의도하지 않은 덮어쓰기와 삭제로부터 보호하며 쓰기 작업을 “실행 취소”할 수 있도록 지원합니다.",
  "Lifecycle Management II - Versioning and Lifecycle Management":
    "수명 주기 관리 II - 버전 관리 및 수명 주기 관리",
  "Creating a New Bucket in a Specific Region":
    "특정 리전에 새 버킷 생성",
  "A Bucket can be created in a specified region":
    "지정된 리전에 버킷을 생성할 수 있습니다",
  "What are Settings and Configurations?": "설정 및 구성이란 무엇인가요?",
  "These configuration settings define runtime  behavior of the SILO server process,  comparable to the mc admin config command":
    "이 구성 설정은 mc admin config 명령과 유사하게 SILO 서버 프로세스의 런타임 동작을 정의합니다",
  "MinIO Feature Overview: Active-Active Replication":
    "MinIO 기능 개요: 액티브-액티브 복제",
  "Learn about MinIO's object replication capabilities and how MinIO provides resilience to common storage disruption scenarios.":
    "MinIO의 객체 복제 기능과 일반적인 스토리지 장애 시나리오에 대한 복원력 제공 방식을 알아보세요.",
  "How is failed replication handled?": "실패한 복제는 어떻게 처리되나요?",
  "SILO queues failed replication operations and retries those operations until replication succeeds.":
    "SILO는 실패한 복제 작업을 대기열에 넣고 복제가 성공할 때까지 해당 작업을 재시도합니다.",
  "What are Replication Workers?": "복제 워커란 무엇인가요?",
  "SILO uses a replication queuing system with multiple concurrent replication workers operating on that queue.":
    "SILO는 여러 동시 복제 워커가 대기열에서 작업을 처리하는 복제 대기열 시스템을 사용합니다.",
  "These configuration settings define runtime behavior of the SILO server process,  comparable to the mc admin config command":
    "이 구성 설정은 mc admin config 명령과 유사하게 SILO 서버 프로세스의 런타임 동작을 정의합니다",
  "Where can I see current Heal status?":
    "현재 복구(Heal) 상태는 어디서 확인할 수 있나요?",
  "Check under Monitoring/Drives on the left hand  menu to see Drive and Bucket Healing status":
    "왼쪽 메뉴의 모니터링/드라이브에서 드라이브 및 버킷 복구 상태를 확인하세요",
  "How is Erasure Coding used to Protect Data?":
    "데이터 보호를 위해 이레이저 코딩이 어떻게 사용되나요?",
  "SILO erasure coding is a data redundancy and  availability feature that allows SILO deployments to  automatically reconstruct objects on-the-fly despite  the loss of multiple drives or nodes in the cluster.":
    "SILO 이레이저 코딩은 클러스터 내 여러 드라이브나 노드가 손실되더라도 SILO 배포가 즉시 객체를 자동으로 재구성할 수 있게 해주는 데이터 중복성 및 가용성 기능입니다.",
  "Recover After Hardware failure": "하드웨어 장애 후 복구",
  "Depending on the deployment topology and  selected erasure code parity, SILO can tolerate loss  of up to half the drives or nodes in the deployment  while maintaining read access to objects.":
    "배포 토폴로지와 선택한 이레이저 코드 패리티에 따라 SILO는 객체에 대한 읽기 액세스를 유지하면서 배포 내 드라이브 또는 노드의 최대 절반까지 손실을 허용할 수 있습니다.",
  "Site Failure Recovery": "사이트 장애 복구",
  "SILO can make the loss of an entire site, while  significant, a relatively minor incident. Site recovery depends on the replication option you use for the site.":
    "전체 사이트의 손실은 중대한 문제이지만, SILO를 사용하면 비교적 경미한 사고로 처리할 수 있습니다. 사이트 복구 방식은 해당 사이트에 구성된 복제 옵션에 따라 달라집니다.",
  "Node Failure Recovery": "노드 장애 복구",
  "If a SILO node suffers complete hardware failure, the node begins healing operations once it rejoins the  deployment.":
    "SILO 노드에 완전한 하드웨어 장애가 발생하면, 해당 노드가 배포에 다시 합류하는 즉시 복구 작업을 시작합니다.",
  "What is SILO Healing?": "SILO 복구(Healing)란 무엇인가요?",
  "Healing is SILO’s ability to restore data after some event causes data loss. Data loss can come from bit rot, drive loss, or node loss.":
    "복구(Healing)는 데이터 손실을 유발하는 이벤트 이후 데이터를 복원하는 SILO의 기능입니다. 데이터 손실은 비트 로트, 드라이브 손실 또는 노드 손실로 인해 발생할 수 있습니다.",
  "Understand SILO Healing Using mc": "mc를 사용한 SILO 복구 이해하기",
  "The mc admin heal command scans for objects that are damaged or corrupted and heals those objects.":
    "mc admin heal 명령은 손상되거나 깨진 객체를 스캔하여 복구합니다.",
  "What is Bit Rot?": "비트 로트(Bit Rot)란 무엇인가요?",
  "Bit rot is data corruption that occurs without the user’s knowledge. SILO combats bit rot with hashing and erasure coding.":
    "비트 로트(Bit Rot)는 사용자가 인지하지 못하는 사이에 발생하는 데이터 손상입니다. SILO는 해싱과 이레이저 코딩으로 비트 로트에 대응합니다.",
  "These configuration settings define runtime behavior of the SILO server process, comparable to the mc admin config command":
    "이 구성 설정은 mc admin config 명령과 유사하게 SILO 서버 프로세스의 런타임 동작을 정의합니다",
  "Overview of MinIO Erasure Coding": "MinIO 이레이저 코딩 개요",
  "Through this MinIO video you will learn about MinIO erasure coding, including erasure sets, erasure parity, and stripe size. You will also learn about how the Reed-Solomon algorithm can be optimized for storage efficiency (yielding cost savings) or data lost protection (number of servers and drives that can fail). The video also walks through the MinIO Erasure Code calculator, considerations for cluster design and the command line syntax needed to establish an erasure code deployment. ":
    "이 MinIO 동영상에서는 이레이저 세트, 이레이저 패리티, 스트라이프 크기를 포함한 MinIO 이레이저 코딩을 배웁니다. 또한 스토리지 효율성(비용 절감) 또는 데이터 손실 보호(장애가 발생할 수 있는 서버 및 드라이브 수)를 위해 Reed-Solomon 알고리즘을 최적화하는 방법도 알아봅니다. MinIO 이레이저 코드 계산기, 클러스터 설계 고려 사항 및 이레이저 코드 배포를 구성하는 데 필요한 명령줄 구문도 함께 살펴봅니다.",
  "Object Scanner": "객체 스캐너",
  "Learn more about how the scanner checks Objects for transition and expiry based on lifecycle rules":
    "스캐너가 수명 주기 규칙에 따라 객체의 전환 및 만료를 어떻게 확인하는지 자세히 알아보세요",
  "What is the Scanner?": "스캐너란 무엇인가요?",
  "One of several low-priority processes SILO runs to check lifecycle management rules, bucket or site replication status, as well as object bit rot and healing":
    "수명 주기 관리 규칙, 버킷 또는 사이트 복제 상태, 객체 비트 로트 및 복구 여부를 확인하기 위해 SILO가 실행하는 여러 낮은 우선순위의 프로세스 중 하나입니다",
  "Lifecycle Management Object Scanner Considerations":
    "수명 주기 관리 객체 스캐너 고려 사항",
  "SILO uses a scanner process to check objects against all configured lifecycle management rules. High IO workloads or limited system resources may delay application of lifecycle management rules":
    "SILO는 스캐너 프로세스를 사용하여 구성된 모든 수명 주기 관리 규칙에 대해 객체를 검사합니다. 높은 IO 워크로드나 제한된 시스템 리소스로 인해 수명 주기 관리 규칙의 적용이 지연될 수 있습니다",
  "Lifecycle Management Lab": "수명 주기 관리 실습",
  "Use the MinIO client to demonstrate expiration rules, the scanner, and transitioning objects to remote tiers.":
    "MinIO 클라이언트를 사용하여 만료 규칙, 스캐너 및 원격 계층으로의 객체 전환을 시연합니다.",
  "What is etcd?": "etcd란 무엇인가요?",
  "etcd is a strongly consistent, distributed key-value  store that provides a reliable way to store data that  needs to be accessed by a distributed system or  cluster of machines.":
    "etcd는 분산 시스템이나 머신 클러스터에서 액세스해야 하는 데이터를 안정적으로 저장할 수 있는 강력한 일관성을 갖춘 분산 키-값 저장소입니다.",
  "What is the logger_webhook Environment Variable?":
    "logger_webhook 환경 변수란 무엇인가요?",
  "The top-level configuration key for defining an  HTTP webhook target for publishing SILO logs.":
    "SILO 로그를 게시할 HTTP Webhook 대상을 정의하기 위한 최상위 구성 키입니다.",
  "Publish Server Logs to HTTP Webhook": "HTTP Webhook으로 서버 로그 게시",
  "You can configure a new HTTP webhook endpoint  to which SILO publishes SILO server logs using  either environment variables or by setting  runtime configuration settings.":
    "환경 변수 또는 런타임 구성 설정을 사용하여 SILO가 서버 로그를 게시할 새 HTTP Webhook 엔드포인트를 구성할 수 있습니다.",
  "Monitoring Logs": "로그 모니터링",
  "SILO supports publishing server logs  and audit logs to an HTTP webhook.":
    "SILO는 서버 로그와 감사 로그를 HTTP Webhook으로 게시하는 기능을 지원합니다.",
  "Monitoring with Prometheus": "Prometheus를 사용한 모니터링",
  "Learn about the monitoring features available  in your MinIO Console and how to export to  Prometheus and get information back so you can  view it in detail.":
    "MinIO 콘솔에서 사용할 수 있는 모니터링 기능과 Prometheus로 내보내고 데이터를 다시 가져와 자세히 확인하는 방법을 알아보세요.",
  "Prometheus Monitoring Lab": "Prometheus 모니터링 실습",
  "Learn how to set up Prometheus and connect it  back to your MinIO cluster so that you can get  detailed history of what's going on in your MinIO  cluster at any given time.":
    "Prometheus를 설정하고 MinIO 클러스터에 연결하여 언제든지 MinIO 클러스터의 작동 상태에 대한 상세 이력을 확인하는 방법을 알아보세요.",
  "Publish Audit Logs to an HTTP webhook": "HTTP Webhook으로 감사 로그 게시",
  "You can configure a new HTTP webhook endpoint  to which SILO publishes audit logs using either  environment variables or by setting runtime  configuration settings":
    "환경 변수 또는 런타임 구성 설정을 사용하여 SILO가 감사 로그를 게시할 새 HTTP Webhook 엔드포인트를 구성할 수 있습니다",
  "Publish Audit Logs to an External Service":
    "외부 서비스로 감사 로그 게시",
  "Audit logs are granular descriptions of each operation  on the SILO deployment supporting security  standards and regulations which require  detailed tracking of operations.":
    "감사 로그는 작업에 대한 상세 추적을 요구하는 보안 표준 및 규정을 지원하기 위해 SILO 배포에서 수행된 각 작업을 세밀하게 기록한 내역입니다.",
  "Publish Events to Kafka": "Kafka로 이벤트 게시",
  "SILO supports publishing bucket notification events to a Kafka service endpoint.":
    "SILO는 버킷 알림 이벤트를 Kafka 서비스 엔드포인트로 게시하는 기능을 지원합니다.",
  "Kafka Service for Bucket Notifications": "버킷 알림용 Kafka 서비스",
  "Learn about environment variables for configuring a Kafka service as a target for Bucket Nofitications.":
    "Kafka 서비스를 버킷 알림 대상으로 구성하기 위한 환경 변수에 대해 알아보세요.",
  "Kafka Service Configuration Settings": "Kafka 서비스 구성 설정",
  "Supported Bucket Notification Targets": "지원되는 버킷 알림 대상",
  "Learn which notification targets are supported by SILO.":
    "SILO에서 지원하는 알림 대상을 확인하세요.",
  "Bucket Notifications": "버킷 알림",
  "SILO bucket notifications allow administrators to send notifications to supported external services on certain object or bucket events.":
    "SILO 버킷 알림을 사용하면 관리자가 특정 객체 또는 버킷 이벤트 발생 시 지원되는 외부 서비스로 알림을 보낼 수 있습니다.",
  "Need more help? Check out additional Troubleshooting options":
    "추가 도움이 필요하신가요? 추가 문제 해결 옵션을 확인해 보세요",
  "Site Replication Prerequisite": "사이트 복제 사전 요구 사항",
  "Check that your setup meets the requirements to deploy Site Replication":
    "구성이 사이트 복제를 배포하기 위한 요구 사항을 충족하는지 확인하세요",
  "Site replication configures multiple independent SILO deployments as a cluster of replicas called peer sites.":
    "사이트 복제는 여러 독립적인 SILO 배포를 피어 사이트(peer site)라고 하는 복제본 클러스터로 구성합니다.",
  "Site Replication Overview": "사이트 복제 개요",
  "See what changes are and are NOT replicated between peer sites":
    "피어 사이트 간에 복제되는 변경 사항과 복제되지 않는 변경 사항을 확인하세요",
  "Site Replication Tutorial": "사이트 복제 튜토리얼",
  "Learn how to set up site replication using Console and the SILO client (mc)":
    "콘솔과 SILO 클라이언트(mc)를 사용하여 사이트 복제를 설정하는 방법을 알아보세요",
  "Transition from SILO to Azure": "SILO에서 Azure로 전환",
  "See the procedure to create a new object lifecycle management rule that transition objects from a SILO bucket to a remote storage tier on the Azure storage backend.":
    "SILO 버킷의 객체를 Azure 스토리지 백엔드의 원격 스토리지 계층으로 전환하는 새 객체 수명 주기 관리 규칙을 생성하는 절차를 확인하세요.",
  "Transition from SILO to GCS": "SILO에서 GCS로 전환",
  "See the procedure to create a new object lifecycle management rule that transitions objects from a SILO bucket to a remote storage tier on the Google Cloud Storage backend.":
    "SILO 버킷의 객체를 Google Cloud Storage 백엔드의 원격 스토리지 계층으로 전환하는 새 객체 수명 주기 관리 규칙을 생성하는 절차를 확인하세요.",
  "Transition from SILO to S3": "SILO에서 S3로 전환",
  "See the procedure to create a new object lifecycle management rule that transitions objects from a SILO bucket to a remote storage tier on the Amazon Web Services S3 storage backend or an S3-compatible service.":
    "SILO 버킷의 객체를 Amazon Web Services S3 스토리지 백엔드 또는 S3 호환 서비스의 원격 스토리지 계층으로 전환하는 새 객체 수명 주기 관리 규칙을 생성하는 절차를 확인하세요.",
  "Transition to Remote SILO Deployment": "원격 SILO 배포로 전환",
  "See the procedure to create a new object lifecycle management rule that transitions objects from a bucket on a primary SILO deployment to a bucket on a remote SILO deployment. ":
    "기본 SILO 배포의 버킷에서 원격 SILO 배포의 버킷으로 객체를 전환하는 새 객체 수명 주기 관리 규칙을 생성하는 절차를 확인하세요.",
  "Object Lifecycle Management": "객체 수명 주기 관리",
  "Use SILO Object Lifecycle Management to create rules for time or date based automatic transition or expiry of objects.":
    "SILO 객체 수명 주기 관리를 사용하여 시간 또는 날짜를 기준으로 객체를 자동 전환하거나 만료하는 규칙을 생성하세요.",
  "MinIO Feature Overview: Object Lifecycle Management":
    "MinIO 기능 개요: 객체 수명 주기 관리",
  "Learn about MinIO's object lifecycle management capabilities.":
    "MinIO의 객체 수명 주기 관리 기능에 대해 알아보세요.",
  "Lifecycle Management I - Tiers": "수명 주기 관리 I - 스토리지 계층",
  "In this video we will cover expiration and transition of objects to an alternate tier of storage.":
    "이 동영상에서는 객체 만료와 다른 스토리지 계층으로의 객체 전환을 다룹니다.",
  Tiers: "스토리지 계층",
  "See the procedure to create a new object lifecycle management rule that transitions objects from a SILO bucket to a remote storage tier on the Azure storage backend.":
    "SILO 버킷의 객체를 Azure 스토리지 백엔드의 원격 스토리지 계층으로 전환하는 새 객체 수명 주기 관리 규칙을 생성하는 절차를 확인하세요.",
  "Console Metrics Dashboard": "콘솔 메트릭 대시보드",
  "The SILO Console provides a point-in-time metrics dashboard by default, and also supports displaying time-series and historical data by querying a Prometheus service configured to scrape data from the SILO deployment.":
    "SILO 콘솔은 기본적으로 특정 시점(point-in-time) 메트릭 대시보드를 제공하며, SILO 배포에서 데이터를 수집하도록 구성된 Prometheus 서비스를 쿼리하여 시계열 및 이력 데이터 표시도 지원합니다.",
  "Available Metrics": "사용 가능한 메트릭",
  "Learn about the different Prometheus metrics published by SILO server":
    "SILO 서버가 게시하는 다양한 Prometheus 메트릭에 대해 알아보세요",
  "Metrics and Alerts": "메트릭 및 알림",
  "For historical metrics and analytics, SILO publishes cluster and node metrics using the Prometheus Data Model.":
    "이력 메트릭 및 분석을 위해 SILO는 Prometheus 데이터 모델을 사용하여 클러스터 및 노드 메트릭을 게시합니다.",
  "Learn about the monitoring features available  in your MinIO Console.":
    "MinIO 콘솔에서 사용할 수 있는 모니터링 기능에 대해 알아보세요.",
  "User Management": "사용자 관리",
  "Each user can have one or more assigned policies that explicitly list the actions and resources to which that user has access. Users can also inherit policies from the groups in which they have membership.":
    "각 사용자에게는 해당 사용자가 액세스할 수 있는 작업과 리소스를 명시적으로 나열하는 하나 이상의 정책을 할당할 수 있습니다. 사용자는 자신이 속한 그룹으로부터 정책을 상속받을 수도 있습니다.",
  "Group Management": "그룹 관리",
  "A group is a collection of users. Each group can have one or more assigned policies that explicitly list the actions and resources to which group members are allowed or denied access.":
    "그룹은 사용자의 모음입니다. 각 그룹에는 그룹 구성원에게 액세스가 허용되거나 거부되는 작업과 리소스를 명시적으로 나열하는 하나 이상의 정책을 할당할 수 있습니다.",
  "MinIO Identity and Access Management: Part 3 - Interfacing with OpenID and LDAP":
    "MinIO ID 및 액세스 관리: 3부 - OpenID 및 LDAP 연동",
  "This video is focused on interfacing with OpenID and LDAP to manage access to MinIO.":
    "이 동영상은 MinIO 액세스 관리를 위해 OpenID 및 LDAP와 연동하는 방법에 중점을 둡니다.",
  "MinIO Authentication and Authorization Using OpenID and Keycloak":
    "OpenID 및 Keycloak을 사용한 MinIO 인증 및 권한 부여",
  "In this video you will learn how to set up an OpenID service, Keycloak, to provide authentication and authorization as part of a MinIO deployment.":
    "이 동영상에서는 MinIO 배포의 일부로 인증과 권한 부여를 제공하기 위해 OpenID 서비스인 Keycloak을 설정하는 방법을 배웁니다.",
  "Drive Healing": "드라이브 복구",
  "The Drives section displays the healing status for a bucket.":
    "드라이브 섹션에는 버킷의 복구 상태가 표시됩니다.",
  "Erasure Coding": "이레이저 코딩",
  "SILO Erasure Coding is a data redundancy and availability feature that allows SILO deployments to automatically reconstruct objects on-the-fly despite the loss of multiple drives or nodes in the cluster.":
    "SILO 이레이저 코딩은 클러스터 내 여러 드라이브나 노드가 손실되더라도 SILO 배포가 즉시 객체를 자동으로 재구성할 수 있게 해주는 데이터 중복성 및 가용성 기능입니다.",
  "Site Healing": "사이트 복구",
  "Any SILO deployment in the site replication configuration can resynchronize damaged replica-eligible data from the peer with the most updated (“latest”) version of that data.":
    "사이트 복제 구성의 모든 SILO 배포는 손상된 복제 대상 데이터를 가장 최신(“latest”) 버전을 보유한 피어로부터 다시 동기화할 수 있습니다.",
  Healing: "복구",
  "SILO Automatically Heals Corrupt or Missing Data On-the-fly":
    "SILO는 손상되거나 누락된 데이터를 즉시 자동 복구합니다",
  "In this video, we will provide an overview of site-wide replication.":
    "이 동영상에서는 사이트 전체 복제에 대한 개요를 설명합니다.",
  Health: "상태 진단",
  "The health section provides an interface for running a health diagnostic for the SILO Deployment. The report is generated on the deployment and downloaded directly to your browser.":
    "상태 진단 섹션에서는 SILO 배포에 대한 상태 진단을 실행할 수 있는 인터페이스를 제공합니다. 보고서는 배포 환경에서 생성되어 브라우저로 직접 다운로드됩니다.",
  "IDP Docs": "IDP 문서",
  "SILO supports multiple external identity managers through OpenID Connect-Compatible Active Directory / LDAP":
    "SILO는 OpenID Connect 호환 Active Directory / LDAP을 통해 여러 외부 자격 증명자를 지원합니다",
  "Built-in SILO IDP": "기본 제공 SILO IDP",
  "SILO includes a built-in IDentity Provider (IDP) that provides core identity management functionality.":
    "SILO에는 핵심 자격 증명 기능을 제공하는 기본 제공 ID 공급자(IDP)가 포함되어 있습니다.",
  "Active Directory / LDAP Access Management":
    "Active Directory / LDAP 액세스 관리",
  "For identities managed by the external AD/LDAP provider, SILO uses the user’s Distinguished Name and attempts to map it against an existing policy.":
    "외부 AD/LDAP 공급자가 관리하는 자격 증명의 경우, SILO는 사용자의 고유 이름(Distinguished Name)을 사용하여 기존 정책에 매핑을 시도합니다.",
  "Keycloak configuration": "Keycloak 구성",
  "You can configure SILO to use Keycloak as an external IDentity Provider (IDP) for authentication of users via the OpenID Connect (OIDC) protocol.":
    "OpenID Connect(OIDC) 프로토콜을 통해 사용자를 인증하기 위한 외부 ID 공급자(IDP)로 Keycloak을 사용하도록 SILO를 구성할 수 있습니다.",
  "LDAP Configuration": "LDAP 구성",
  "SILO supports configuring a single Active Directory / LDAP Connect for external management of user identities.":
    "SILO는 사용자 ID의 외부 관리를 위해 단일 Active Directory / LDAP 연결 구성을 지원합니다.",
  "OIDC Configuration": "OIDC 구성",
  "SILO supports using an OpenID Connect (OIDC) compatible IDentity Provider (IDP) such as Okta, KeyCloak, Dex, Google, or Facebook for external management of user identities.":
    "SILO는 사용자 ID의 외부 관리를 위해 Okta, KeyCloak, Dex, Google, Facebook 등 OpenID Connect(OIDC) 호환 ID 공급자(IDP) 사용을 지원합니다.",
  "KMS overview": "KMS 개요",
  "MinIO's cryptographic expert shares why MinIO built KES, what it is used for and how it fits into the MinIO architecture.":
    "MinIO의 암호화 전문가가 MinIO가 KES를 구축한 이유, 용도 및 MinIO 아키텍처에서의 역할을 설명합니다.",
  "Learn about key management using KMS.":
    "KMS를 사용한 키 관리에 대해 알아보세요.",
  "Text snippet that will be relevant to the user will  go here  made to look nice in the helpitem size  on two-three lines":
    "사용자와 관련된 텍스트 스니펫이 여기에 표시되며, 도움말 항목 크기에 맞게 2~3줄로 보기 좋게 배치됩니다.",
  "Error logs can be filtered by node and log type, as well as search for specific text in the logs.":
    "오류 로그는 노드 및 로그 유형별로 필터링할 수 있으며, 로그 내에서 특정 텍스트를 검색할 수도 있습니다.",
  "Audit Logs": "감사 로그",
  "You can configure an HTTP webhook endpoint to which SILO publishes audit logs using either environment variables or by setting runtime configuration settings.":
    "환경 변수 또는 런타임 구성 설정을 사용하여 SILO가 감사 로그를 게시할 HTTP Webhook 엔드포인트를 구성할 수 있습니다.",
  "Object Lambda": "Object Lambda",
  "SILO’s Object Lambda enables developers to programmatically transform objects on demand.":
    "SILO의 Object Lambda를 사용하면 개발자가 필요에 따라 프로그래밍 방식으로 객체를 변환할 수 있습니다.",
  "MinIO Event Notifications - Overview": "MinIO 이벤트 알림 - 개요",
  "Use the Event framework to see what's going on in the system using Bucket, Object, Replication and ILM events.":
    "이벤트 프레임워크를 사용하여 버킷, 객체, 복제 및 ILM 이벤트로 시스템에서 일어나는 일을 확인하세요.",
  "Managing Event Notifications Using MinIO MC Commands":
    "MinIO MC 명령어를 사용한 이벤트 알림 관리",
  "This video provides an overview of the types of event notifications and how to set them up using MinIO's mc commands.":
    "이 동영상에서는 이벤트 알림의 유형과 MinIO의 mc 명령어를 사용하여 설정하는 방법을 개괄적으로 설명합니다.",
  "MinIO Events Notifications - Setting Up Webhooks Using Python":
    "MinIO 이벤트 알림 - Python을 사용한 Webhook 설정",
  "This video provides an overview of how to use Python and Flask to set up a Webhook on MinIO. ":
    "이 동영상에서는 Python과 Flask를 사용하여 MinIO에 Webhook을 설정하는 방법을 개괄적으로 설명합니다.",
  "MinIO Event Notifications - Using The MinIO Python SDK to Write Custom Webhooks":
    "MinIO 이벤트 알림 - MinIO Python SDK를 사용한 사용자 지정 Webhook 작성",
  "This video dives deeper into using the MinIO Python SDK to setup and manage notifications.":
    "이 동영상에서는 MinIO Python SDK를 사용하여 알림을 설정하고 관리하는 방법을 심층적으로 다룹니다.",
  "Object Management": "객체 관리",
  "Learn about Objects and how  SILO allows you to manage them":
    "객체와 SILO에서 객체를 관리하는 방법에 대해 알아보세요",
  "Managing Objects with the Object Browser":
    "객체 브라우저를 사용한 객체 관리",
  "Learn how to use the Console Object Browser  to manage your Objects":
    "콘솔 객체 브라우저를 사용하여 객체를 관리하는 방법을 알아보세요",
  "Manipulating Objects": "객체 조작",
  "A demo of Prefixes & Objects with examples of copying and deleting an object, as well as CopySource Object.":
    "객체 복사 및 삭제와 CopySource 객체 예제가 포함된 접두사 및 객체 데모입니다.",
  "Example Policy - Bucket Resource Access":
    "정책 예제 - 버킷 리소스 액세스",
  "An example policy demonstrating authorization  limited to a named bucket":
    "지정된 버킷으로 권한 부여를 제한하는 방법을 보여주는 정책 예제입니다",
  Performance: "성능",
  "The performance section provides an interface for running a performance test of the deployment.":
    "성능 섹션에서는 배포에 대한 성능 테스트를 실행할 수 있는 인터페이스를 제공합니다.",
  Profile: "프로파일",
  "The profile section provides an interface for running system profiling of the deployment. The results can provide insight into the SILO server process running on a given node.":
    "프로파일 섹션에서는 배포에 대한 시스템 프로파일링을 실행할 수 있는 인터페이스를 제공합니다. 결과를 통해 특정 노드에서 실행 중인 SILO 서버 프로세스에 대한 인사이트를 얻을 수 있습니다.",
  Inspect: "검사",
  "The inspect section provides an interface for capturing the erasure-coded metadata associated to an object or objects.":
    "검사 섹션에서는 하나 이상의 객체와 연결된 이레이저 코딩 메타데이터를 수집할 수 있는 인터페이스를 제공합니다.",
  "Encrypt Inspect Output": "검사 출력 암호화",
  "You can encrypt the output of the mc support inspect command for enhanced security when transferring the files off the deployment.":
    "배포 외부로 파일을 전송할 때 보안을 강화하기 위해 mc support inspect 명령의 출력을 암호화할 수 있습니다.",
  "What is Trace?": "추적(Trace)이란 무엇인가요?",
  "The trace section provides HTTP trace functionality for a bucket or buckets on the deployment.":
    "추적 섹션에서는 배포 내 하나 이상의 버킷에 대한 HTTP 추적 기능을 제공합니다.",
  Users: "사용자",
  "What is Watch?": "감시(Watch)란 무엇인가요?",
  "The Watch section displays S3 events as they occur on the selected bucket.":
    "감시 섹션에는 선택한 버킷에서 발생하는 S3 이벤트가 실시간으로 표시됩니다.",
  "Access Managemnt": "액세스 관리",
  "Object Locking": "객체 잠금",
  "SILO Object Locking (“Object Retention”) enforces Write-Once Read-Many (WORM) immutability to protect versioned objects from deletion.":
    "SILO 객체 잠금(“객체 보존”)은 버전 관리된 객체를 삭제로부터 보호하기 위해 WORM(Write-Once Read-Many) 불변성을 적용합니다.",
  Encryption: "암호화",
  "SILO Server-Side Encryption (SSE) protects objects as part of write operations, allowing clients to take advantage of server processing power to secure objects at the storage layer (encryption-at-rest).":
    "SILO 서버 측 암호화(SSE)는 쓰기 작업의 일부로 객체를 보호하여, 클라이언트가 서버의 처리 성능을 활용해 스토리지 계층에서 객체를 안전하게 보호(저장 시 암호화)할 수 있도록 합니다.",
  "Learn how to use Console to manage Buckets":
    "콘솔을 사용하여 버킷을 관리하는 방법을 알아보세요",
  "Bucket Replication": "버킷 복제",
  "SILO server-side bucket replication is an automatic bucket-level configuration that synchronizes objects between a source and destination bucket.":
    "SILO 서버 측 버킷 복제는 소스 버킷과 대상 버킷 간에 객체를 동기화하는 버킷 수준의 자동 구성입니다.",
  "This video gives an overview of how to set up and use object versioning as part of a data lifecycle management strategy.":
    "이 동영상에서는 데이터 수명 주기 관리 전략의 일환으로 객체 버전 관리를 설정하고 사용하는 방법을 개괄적으로 설명합니다.",
  "Versioning Lab": "버전 관리 실습",
  "This demo will take you through the steps to manage versioned objects using the MinIO command line tools.":
    "이 데모에서는 MinIO 명령줄 도구를 사용하여 버전 관리된 객체를 관리하는 단계를 안내합니다.",
  "Bucket Replication Requirements": "버킷 복제 요구 사항",
  "Check here to ensure you meet the prerequisites before setting up any replication configurations.":
    "복제 구성을 설정하기 전에 여기서 사전 요구 사항을 충족하는지 확인하세요.",
  "Bucket Replication Overview": "버킷 복제 개요",
  "In this video, we will cover bucket level replication, both active-passive and active-active.":
    "이 동영상에서는 액티브-패시브 및 액티브-액티브 방식의 버킷 수준 복제를 다룹니다.",
  "Replication Lab I": "복제 실습 I",
  "Demonstrates bucket replication concepts using MinIO Client, including active-passive and active-active replication.":
    "액티브-패시브 및 액티브-액티브 복제를 포함하여 MinIO 클라이언트를 사용한 버킷 복제 개념을 시연합니다.",
  "Replication Lab II": "복제 실습 II",
  "Demonstrates site replication concepts using MinIO Client, including active-passive and active-active replication.":
    "액티브-패시브 및 액티브-액티브 복제를 포함하여 MinIO 클라이언트를 사용한 사이트 복제 개념을 시연합니다.",
  "Access Management": "액세스 관리",
  "Logging in": "로그인",
  "Sign in with the root credentials, an IAM user access key, or temporary STS credentials via Other Authentication Methods.":
    "루트 자격 증명, IAM 사용자 액세스 키 또는 다른 인증 방법을 통한 임시 STS 자격 증명으로 로그인하세요.",
  "Console configuration": "콘솔 구성",
  "Configure identity providers, TLS, and session settings for the console on the server side.":
    "서버 측에서 콘솔의 ID 공급자, TLS 및 세션 설정을 구성하세요.",
  "Replication Internals": "복제 내부 동작",
  "Learn details of the SILO replication process.":
    "SILO 복제 프로세스의 세부 사항을 알아보세요.",
  "One-way Bucket Replication": "단방향 버킷 복제",
  "Guidance on configuring one-way Bucket replication using SILO Console.":
    "SILO 콘솔을 사용하여 단방향 버킷 복제를 구성하는 안내입니다.",
  "Two-way Bucket Replication": "양방향 버킷 복제",
  "Guidance on configuring two-way (active-active) Bucket replication using SILO Console.":
    "SILO 콘솔을 사용하여 양방향(액티브-액티브) 버킷 복제를 구성하는 안내입니다.",
};

export default messages;
