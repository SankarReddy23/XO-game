#!/usr/bin/env python3
"""Simple Tic Tac Toe game for two players in the terminal."""

from __future__ import annotations


def display_board(board: list[str]) -> None:
    print("\nCurrent board:")
    print(f" {board[0]} | {board[1]} | {board[2]}")
    print("---+---+---")
    print(f" {board[3]} | {board[4]} | {board[5]}")
    print("---+---+---")
    print(f" {board[6]} | {board[7]} | {board[8]}")
    print()


def is_winner(board: list[str], player: str) -> bool:
    winning_positions = [
        (0, 1, 2),
        (3, 4, 5),
        (6, 7, 8),
        (0, 3, 6),
        (1, 4, 7),
        (2, 5, 8),
        (0, 4, 8),
        (2, 4, 6),
    ]
    return any(board[a] == board[b] == board[c] == player for a, b, c in winning_positions)


def board_full(board: list[str]) -> bool:
    return all(space != " " for space in board)


def get_player_move(board: list[str], player: str) -> int:
    while True:
        move = input(f"Player {player}, choose a square (1-9): ").strip()
        if not move.isdigit():
            print("Please enter a number from 1 to 9.")
            continue
        position = int(move) - 1
        if position < 0 or position > 8:
            print("That position is out of range. Try again.")
            continue
        if board[position] != " ":
            print("That square is already taken. Choose another.")
            continue
        return position


def play_game() -> None:
    board = [" "] * 9
    current_player = "X"

    print("Welcome to Tic Tac Toe!")
    print("Players alternate moves. X goes first.")
    display_board([str(i + 1) for i in range(9)])

    while True:
        display_board(board)
        move = get_player_move(board, current_player)
        board[move] = current_player

        if is_winner(board, current_player):
            display_board(board)
            print(f"Player {current_player} wins! Congratulations!")
            break

        if board_full(board):
            display_board(board)
            print("It's a tie! No more moves left.")
            break

        current_player = "O" if current_player == "X" else "X"

    print("Thanks for playing!")


if __name__ == "__main__":
    play_game()
