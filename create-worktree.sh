#!/bin/bash
if [ $# -eq 0 ]; then
        echo "Error: Please enter the worktree name!"
        return 1
fi

# Receive the first argument as the worktree name
ARGUMENT=$1
WORKTREE_PATH="../worktree/$ARGUMENT"

# Create a work tree and change the current location if successful
if git worktree add "$WORKTREE_PAHT"; then
        echo "Worktree creation success: $WORKTREE_PATH"
        cd "$WORKTREE_PATH" || return 1
        echo "Directory change complete $(pwd)"
        claude
else
        echo "Failed to create worktree."
        return 1
fi