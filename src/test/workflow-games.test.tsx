import { fireEvent, render, screen, within, cleanup } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";
import { sessions } from "@/data/sessions";
import { MatchingGame, OrderingGame } from "@/components/WorkflowGames";
import { matchCorrect, orderScore, shuffledIndices } from "@/lib/game-scoring";

afterEach(cleanup);
const session = sessions.find((s) => s.id === "marketing-30-oct");

describe("30 Oct session game rules", () => {
  it("has 6 roles, 6 handoff steps, and 10 quiz questions after the 9 Oct sessions", () => {
    expect(sessions.map((s) => s.date)).toEqual(["9 Oct", "9 Oct", "9 Oct", "30 Oct"]);
    expect(session?.games.map((g) => g.pairs?.length ?? g.steps?.length ?? g.questions.length)).toEqual([6, 6, 10]);
  });
  it("places human approval before production in the correct chain", () => {
    expect(session?.games[1]?.steps?.[3]).toBe("You approve it and save it to the knowledge base");
    expect(session?.games[1]?.steps?.[4]).toBe("Designer + Copywriter make the key visuals and channel messaging");
  });
  it("scores each correct position once and shuffles all 6 steps", () => {
    expect(orderScore([0, 1, 2, 3, 4, 5])).toBe(6);
    expect(orderScore([1, 0, 2, 3, 5, 4])).toBe(2);
    const order = shuffledIndices(6);
    expect([...order].sort()).toEqual([0, 1, 2, 3, 4, 5]);
    expect(order).not.toEqual([0, 1, 2, 3, 4, 5]);
  });
  it("awards matching points once per role and resets on replay", () => {
    const game = session?.games[0];
    if (!game?.pairs) throw new Error("Missing matching game");
    render(<MatchingGame game={game} />);
    for (const pair of game.pairs) {
      fireEvent.click(screen.getByRole("button", { name: pair.role, exact: true }));
      fireEvent.click(screen.getByRole("button", { name: pair.job, exact: true }));
    }
    expect(screen.getByText("Score: 6 / 6")).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Brief Writer", exact: true })).toBeDisabled();
    fireEvent.click(screen.getByRole("button", { name: "Play again" }));
    expect(screen.getByText("Score: 0 / 6")).toBeInTheDocument();
    expect(matchCorrect(0, 1)).toBe(false);
  });
  it("scores the ordered handoff and resets on replay", () => {
    const game = session?.games[1];
    if (!game?.steps) throw new Error("Missing ordering game");
    render(<OrderingGame game={game} />);
    game.steps.forEach((step, destination) => {
      let position = within(screen.getByRole("list")).getAllByRole("listitem").findIndex((li) => li.textContent?.includes(step));
      while (position > destination) {
        fireEvent.click(screen.getByRole("button", { name: `Move ${step} up` }));
        position--;
      }
    });
    fireEvent.click(screen.getByRole("button", { name: "Check order" }));
    expect(screen.getByText("Score: 6 / 6")).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: "Play again" }));
    expect(screen.getByText("Score: 0 / 6")).toBeInTheDocument();
  });
});