import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it } from "vitest";
import CheckboxError from "../../examples/checkbox-error";
import CheckboxGroupValidation from "../../examples/checkboxgroup-validation";

describe("CheckboxError", () => {
  it("체크하지 않고 제출하면 오류를 띄우고 체크박스로 포커스를 옮긴다", async () => {
    const user = userEvent.setup();
    render(<CheckboxError />);

    await user.click(screen.getByRole("button", { name: "가입하기" }));

    expect(screen.getByText("이용약관에 동의해주세요.")).toBeInTheDocument();
    expect(screen.getByRole("checkbox")).toHaveFocus();
  });

  it("체크하면 오류가 도움말로 돌아간다", async () => {
    const user = userEvent.setup();
    render(<CheckboxError />);

    await user.click(screen.getByRole("button", { name: "가입하기" }));
    await user.click(screen.getByRole("checkbox"));

    expect(
      screen.getByText("동의하지 않으면 가입할 수 없습니다."),
    ).toBeInTheDocument();
    expect(
      screen.queryByText("이용약관에 동의해주세요."),
    ).not.toBeInTheDocument();
  });

  it("실패한 뒤 다시 제출에 성공하면 체크를 풀어도 오류를 띄우지 않는다", async () => {
    const user = userEvent.setup();
    render(<CheckboxError />);

    await user.click(screen.getByRole("button", { name: "가입하기" }));
    await user.click(screen.getByRole("checkbox"));
    await user.click(screen.getByRole("button", { name: "가입하기" }));
    await user.click(screen.getByRole("checkbox"));

    expect(
      screen.queryByText("이용약관에 동의해주세요."),
    ).not.toBeInTheDocument();
  });
});

describe("CheckboxGroupValidation", () => {
  it("아무것도 고르지 않고 제출하면 오류를 띄우고 첫 항목으로 포커스를 옮긴다", async () => {
    const user = userEvent.setup();
    render(<CheckboxGroupValidation />);

    await user.click(screen.getByRole("button", { name: "구독하기" }));

    expect(
      screen.getByText("관심 분야를 하나 이상 골라주세요."),
    ).toBeInTheDocument();
    expect(screen.getByRole("checkbox", { name: "프론트엔드" })).toHaveFocus();
  });

  it("하나라도 고르면 오류가 도움말로 돌아간다", async () => {
    const user = userEvent.setup();
    render(<CheckboxGroupValidation />);

    await user.click(screen.getByRole("button", { name: "구독하기" }));
    await user.click(screen.getByRole("checkbox", { name: "백엔드" }));

    expect(
      screen.getByText("고른 분야의 소식을 메일로 보내드립니다."),
    ).toBeInTheDocument();
    expect(
      screen.queryByText("관심 분야를 하나 이상 골라주세요."),
    ).not.toBeInTheDocument();
  });

  it("실패한 뒤 다시 제출에 성공하면 선택을 풀어도 오류를 띄우지 않는다", async () => {
    const user = userEvent.setup();
    render(<CheckboxGroupValidation />);

    await user.click(screen.getByRole("button", { name: "구독하기" }));
    await user.click(screen.getByRole("checkbox", { name: "백엔드" }));
    await user.click(screen.getByRole("button", { name: "구독하기" }));
    await user.click(screen.getByRole("checkbox", { name: "백엔드" }));

    expect(
      screen.queryByText("관심 분야를 하나 이상 골라주세요."),
    ).not.toBeInTheDocument();
  });
});
