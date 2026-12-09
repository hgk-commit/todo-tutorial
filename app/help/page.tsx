import type { Metadata } from "next"
import Link from "next/link"

export const metadata: Metadata = {
  title: "사용법 | todo",
}

const SECTIONS: { title: string; steps: string[] }[] = [
  {
    title: "할 일 추가",
    steps: [
      "입력창에 할 일을 적고 Enter를 누릅니다.",
      "빈 칸이나 공백만 있는 내용은 추가되지 않습니다.",
      "새 할 일을 추가하면 목록이 '전체' 보기로 돌아갑니다.",
    ],
  },
  {
    title: "완료 표시",
    steps: [
      "할 일 왼쪽의 체크박스를 누르면 완료로 표시됩니다.",
      "다시 누르면 진행 중으로 돌아갑니다.",
    ],
  },
  {
    title: "내용 수정",
    steps: [
      "할 일 글자를 두 번 클릭하면 수정할 수 있습니다.",
      "Enter를 누르거나 다른 곳을 클릭하면 저장됩니다.",
      "Esc를 누르면 수정을 취소합니다. 내용을 모두 지우면 원래 내용이 유지됩니다.",
    ],
  },
  {
    title: "삭제",
    steps: [
      "할 일 오른쪽의 휴지통 버튼을 누르면 바로 삭제됩니다.",
      "완료한 일이 있으면 목록 아래 '완료한 일 지우기' 버튼으로 한 번에 지울 수 있습니다.",
    ],
  },
  {
    title: "필터",
    steps: [
      "'전체', '진행중', '완료' 탭으로 보고 싶은 할 일만 골라 볼 수 있습니다.",
    ],
  },
  {
    title: "저장",
    steps: [
      "할 일은 지금 쓰는 브라우저에 자동으로 저장됩니다.",
      "다른 브라우저나 기기에서는 보이지 않으며, 브라우저 데이터를 지우면 함께 사라집니다.",
    ],
  },
]

export default function HelpPage() {
  return (
    <main className="mx-auto flex min-h-svh w-full max-w-md flex-col gap-6 p-6 pt-16">
      <div className="flex flex-col gap-2">
        <h1 className="text-3xl font-bold tracking-tight">사용법</h1>
        <p className="text-sm text-muted-foreground">
          할 일 앱을 쓰는 방법을 안내합니다.
        </p>
      </div>
      {SECTIONS.map(({ title, steps }) => (
        <section key={title} className="flex flex-col gap-2">
          <h2 className="text-lg font-semibold">{title}</h2>
          <ul className="list-disc space-y-1 pl-5 text-sm">
            {steps.map((step) => (
              <li key={step}>{step}</li>
            ))}
          </ul>
        </section>
      ))}
      <Link
        href="/"
        className="text-sm text-muted-foreground underline underline-offset-4 hover:text-foreground"
      >
        ← 할 일 목록으로 돌아가기
      </Link>
    </main>
  )
}
