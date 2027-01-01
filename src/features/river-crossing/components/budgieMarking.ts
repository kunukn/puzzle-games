import { createContext } from "react";

/*
 * Which budgie the game has, so that its signs and explanations show that one
 * (0002): its looks differ in every colour, where another animal's are much
 * alike. The usual one outside a game.
 */
export const BudgieMarkingContext = createContext(0);
