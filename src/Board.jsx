import React, { useEffect, useState } from "react";
import { ArrowLeft, Bot, User, Handshake } from "lucide-react";

const Board = ({ boardSize, setScreen }) => {
  const [board, setBoard] = useState(
    Array.from({ length: Number(boardSize.y) }, () =>
      Array(Number(boardSize.x)).fill(null)
    )
  );
  const [currentPlayer, setCurrentPlayer] = useState("X");

  const [scores, setScores] = useState({ bot: 0, player: 0 });

  const [gameResult, setGameResult] = useState(null);
  const [matchingTiles, setMatchingTiles] = useState([]);

  const [showThinking, setShowThinking] = useState(false);

  const handleCellClick = (row, col) => {
    if (board[row][col] || gameResult || showThinking) return;

    const newBoard = board.map((r) => [...r]);
    newBoard[row][col] = currentPlayer;
    setBoard(newBoard);
    setCurrentPlayer(currentPlayer === "X" ? "O" : "X");
  };

  const handlePlayAgain = () => {
    const newBoard = Array(boardSize.y)
      .fill(null)
      .map(() => Array(boardSize.x).fill(null));
    setBoard(newBoard);
    setCurrentPlayer("X");
    setGameResult(null);
    setMatchingTiles([]);
  };

  const handleReset = () => {
    const newBoard = Array(boardSize.y)
      .fill(null)
      .map(() => Array(boardSize.x).fill(null));
    setBoard(newBoard);
    setCurrentPlayer("X");
  };

  const getWinningBgColor = () => {
    return gameResult === "X" ? "#FEF3C7" : "#E9D5FF";
  };

  const cellSize = Math.min(500 / Math.max(boardSize.x, boardSize.y), 80);

  const checkForWinOrDraw = () => {
    const rowCellCount = board.length;
    const columnCellCount = board[0].length;
    let playerX = 0;
    let playerO = 0;
    let cellCount = 0;
    let matchingCells = [];
    const clear = () => {
      playerX = 0;
      playerO = 0;
      cellCount = 0;
      matchingCells = [];
    };

    // X
    for (let j = 0; j < rowCellCount; j++) {
      for (let k = 0; k < columnCellCount; k++) {
        if (board[j][k] === "X") playerX++;
        if (board[j][k] === "O") playerO++;
        cellCount++;
        matchingCells.push(`cell-${j}${k}`);
      }
      if (cellCount === playerX || cellCount === playerO) {
        setMatchingTiles(matchingCells);
        setGameResult(cellCount === playerX ? "X" : "O");
        setScores(
          cellCount === playerX
            ? { ...scores, player: scores.player + 1 }
            : { ...scores, bot: scores.bot + 1 }
        );
        return true;
      }
      clear();
    }

    // Y
    for (let j = 0; j < rowCellCount; j++) {
      for (let k = 0; k < rowCellCount; k++) {
        if (board[k][j] === "X") playerX++;
        if (board[k][j] === "O") playerO++;
        cellCount++;
        matchingCells.push(`cell-${k}${j}`);
      }
      if (cellCount === playerX || cellCount === playerO) {
        setMatchingTiles(matchingCells);
        setGameResult(cellCount === playerX ? "X" : "O");
        setScores(
          cellCount === playerX
            ? { ...scores, player: scores.player + 1 }
            : { ...scores, bot: scores.bot + 1 }
        );
        return true;
      }
      clear();
    }

    // X -> Y
    for (let j = 0 - columnCellCount + 1; j < columnCellCount; j++) {
      for (let k = 0; k < columnCellCount; k++) {
        if (board[j + k]?.[k] !== undefined) {
          if (board[j + k][k] === "X") playerX++;
          if (board[j + k][k] === "O") playerO++;
          cellCount++;
          matchingCells.push(`cell-${j + k}${k}`);
        }
      }
      if (cellCount >= 3 && (cellCount === playerX || cellCount === playerO)) {
        setMatchingTiles(matchingCells);
        setGameResult(cellCount === playerX ? "X" : "O");
        setScores(
          cellCount === playerX
            ? { ...scores, player: scores.player + 1 }
            : { ...scores, bot: scores.bot + 1 }
        );
        return true;
      }
      clear();
    }

    // Y -> X
    for (let j = 0; j < columnCellCount * 2 - 1; j++) {
      for (let k = 0; k < columnCellCount; k++) {
        if (board[k]?.[j - k] !== undefined) {
          if (board[k][j - k] === "X") playerX++;
          if (board[k][j - k] === "O") playerO++;
          cellCount++;
          matchingCells.push(`cell-${k}${j - k}`);
        }
      }
      if (cellCount >= 3 && (cellCount === playerX || cellCount === playerO)) {
        setMatchingTiles(matchingCells);
        setGameResult(cellCount === playerX ? "X" : "O");
        setScores(
          cellCount === playerX
            ? { ...scores, player: scores.player + 1 }
            : { ...scores, bot: scores.bot + 1 }
        );
        return true;
      }
      clear();
    }

    // Draw
    let played = 0;
    for (let j = 0; j < rowCellCount; j++) {
      for (let k = 0; k < columnCellCount; k++) {
        if (board[j][k] !== null) played++;
        cellCount++;
      }
    }
    if (played === cellCount) {
      setGameResult("D");
      return true;
    }
  };

  const botPlay = (y, x) => {
    setShowThinking(true);
    const timeoutId = setTimeout(() => {
      setBoard((prevBoard) => {
        const newBoard = prevBoard.map((row) => [...row]);
        newBoard[y][x] = currentPlayer;
        return newBoard;
      });

      setCurrentPlayer((prev) => (prev === "X" ? "O" : "X"));
      setShowThinking(false);
      clearTimeout(timeoutId);
    }, 1000);
  };

  const blockOrWin = (player) => {
    const rowCellCount = board.length;
    const columnCellCount = board[0].length;
    let emptyCell = null;
    let count = 0;
    let diagonalCellCount = 0;
    const opponent = player === "X" ? "O" : "X";

    const clear = () => {
      emptyCell = null;
      count = 0;
      diagonalCellCount = 0;
    };

    // X
    for (let j = 0; j < rowCellCount; j++) {
      for (let k = 0; k < columnCellCount; k++) {
        if (board[j][k] === opponent) count++;
        if (board[j][k] === null) {
          emptyCell = { y: j, x: k };
        }
      }
      if (columnCellCount === count + 1 && emptyCell !== null) {
        botPlay(emptyCell.y, emptyCell.x);
        return true;
      }
      clear();
    }

    // Y
    for (let j = 0; j < rowCellCount; j++) {
      for (let k = 0; k < rowCellCount; k++) {
        if (board[k][j] === opponent) count++;
        if (board[k][j] === null) {
          emptyCell = { y: k, x: j };
        }
      }
      if (rowCellCount === count + 1 && emptyCell !== null) {
        botPlay(emptyCell.y, emptyCell.x);
        return true;
      }
      clear();
    }

    // X -> Y
    for (let j = 0 - columnCellCount + 1; j < columnCellCount; j++) {
      for (let k = 0; k < columnCellCount; k++) {
        if (board[j + k]?.[k] !== undefined) {
          if (board[j + k][k] === opponent) count++;
          if (board[j + k][k] === null) {
            emptyCell = { y: j + k, x: k };
          }
          diagonalCellCount++;
        }
      }
      if (
        diagonalCellCount >= 3 &&
        diagonalCellCount === count + 1 &&
        emptyCell !== null
      ) {
        botPlay(emptyCell.y, emptyCell.x);
        return true;
      }
      clear();
    }

    // Y -> X
    for (let j = 0; j < columnCellCount * 2 - 1; j++) {
      for (let k = 0; k < columnCellCount; k++) {
        if (board[k]?.[j - k] !== undefined) {
          if (board[k][j - k] === opponent) count++;
          if (board[k][j - k] === null) {
            emptyCell = { y: k, x: j - k };
          }
          diagonalCellCount++;
        }
      }
      if (
        diagonalCellCount >= 3 &&
        diagonalCellCount === count + 1 &&
        emptyCell !== null
      ) {
        botPlay(emptyCell.y, emptyCell.x);
        return true;
      }
      clear();
    }
    return false;
  };

  const build = () => {
    const rowCellCount = board.length;
    const columnCellCount = board[0].length;
    let playerX = 0;
    let playerO = 0;
    let emptyCells = [];
    let diagonalCellCount = 0;
    const clear = () => {
      playerX = 0;
      playerO = 0;
      emptyCells = [];
      diagonalCellCount = 0;
    };

    // X
    for (let j = 0; j < rowCellCount; j++) {
      for (let k = 0; k < columnCellCount; k++) {
        if (board[j][k] === "X") playerX++;
        if (board[j][k] === "O") playerO++;
        if (board[j][k] === null) {
          emptyCells.push({ y: j, x: k });
        }
      }
      if (playerX === 0 && playerO > 0 && emptyCells.length) {
        const random = Math.floor(Math.random() * emptyCells.length);
        botPlay(emptyCells[random].y, emptyCells[random].x);
        return true;
      }
      clear();
    }

    // Y
    for (let j = 0; j < rowCellCount; j++) {
      for (let k = 0; k < rowCellCount; k++) {
        if (board[k][j] === "X") playerX++;
        if (board[k][j] === "O") playerO++;
        if (board[k][j] === null) {
          emptyCells.push({ y: k, x: j });
        }
      }
      if (playerX === 0 && playerO > 0 && emptyCells.length) {
        const random = Math.floor(Math.random() * emptyCells.length);
        botPlay(emptyCells[random].y, emptyCells[random].x);
        return true;
      }
      clear();
    }

    // X -> Y
    for (let j = 0 - columnCellCount + 1; j < columnCellCount; j++) {
      for (let k = 0; k < columnCellCount; k++) {
        if (board[j + k]?.[k] !== undefined) {
          if (board[j + k][k] === "X") playerX++;
          if (board[j + k][k] === "O") playerO++;
          if (board[j + k][k] === null) {
            emptyCells.push({ y: j + k, x: k });
          }
          diagonalCellCount++;
        }
      }
      if (
        diagonalCellCount >= 3 &&
        playerX === 0 &&
        playerO > 0 &&
        emptyCells.length
      ) {
        const random = Math.floor(Math.random() * emptyCells.length);
        botPlay(emptyCells[random].y, emptyCells[random].x);
        return true;
      }
      clear();
    }

    // Y -> X
    for (let j = 0; j < columnCellCount * 2 - 1; j++) {
      for (let k = 0; k < columnCellCount; k++) {
        if (board[k]?.[j - k] !== undefined) {
          if (board[k][j - k] === "X") playerX++;
          if (board[k][j - k] === "O") playerO++;
          if (board[k][j - k] === null) {
            emptyCells.push({ y: k, x: j - k });
          }
          diagonalCellCount++;
        }
      }
      if (
        diagonalCellCount >= 3 &&
        playerX === 0 &&
        playerO > 0 &&
        emptyCells.length
      ) {
        const random = Math.floor(Math.random() * emptyCells.length);
        botPlay(emptyCells[random].y, emptyCells[random].x);
        return true;
      }
      clear();
    }
    return false;
  };

  const randomPlay = () => {
    const rowCellCount = board.length;
    const columnCellCount = board[0].length;
    let emptyCells = [];
    for (let j = 0; j < rowCellCount; j++) {
      for (let k = 0; k < columnCellCount; k++) {
        if (board[j][k] === null) {
          emptyCells.push({ y: j, x: k });
        }
      }
    }
    if (emptyCells.length) {
      const random = Math.floor(Math.random() * emptyCells.length);
      botPlay(emptyCells[random].y, emptyCells[random].x);
    }
  };

  useEffect(() => {
    const winOrDraw = checkForWinOrDraw();
    if (currentPlayer === "X" || winOrDraw) return;

    // Win
    const win = blockOrWin("X");
    if (!win) {
      // Block
      const block = blockOrWin("O");
      if (!block) {
        // Build
        const develop = build();
        if (!develop) {
          randomPlay();
        }
      }
    }
  }, [currentPlayer]);

  return (
    <div style={styles.container}>
      <div style={styles.gameWrapper}>
        <div style={styles.gameHeader}>
          <button
            onClick={() => setScreen("setup")}
            style={styles.backButton}
            onMouseEnter={(e) => {
              e.currentTarget.style.backgroundColor = "#F3F4F6";
              e.currentTarget.style.boxShadow =
                "0 20px 25px -5px rgba(0, 0, 0, 0.1)";
              e.currentTarget.style.transform = "translateX(-4px)";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.backgroundColor = "white";
              e.currentTarget.style.boxShadow =
                "0 10px 15px -3px rgba(0, 0, 0, 0.1)";
              e.currentTarget.style.transform = "translateX(0)";
            }}
          >
            <ArrowLeft color="#374151" />
          </button>
          <h1 style={{ ...styles.title, flex: 1, marginBottom: 0 }}>
            Tic Tac Toe Game
          </h1>
          <div style={styles.spacer}></div>
        </div>

        <div style={styles.scoreCard}>
          <div style={styles.playerInfo}>
            <div style={styles.avatarWrapper}>
              <div style={{ ...styles.avatar, backgroundColor: "#F3E8FF" }}>
                <Bot color="#9333EA" />
              </div>
              {showThinking && (
                <div style={styles.thinkingPopup}>
                  <div style={styles.thinkingContent}>
                    <span style={styles.thinkingText}>thinking</span>
                    <span style={styles.dotsWrapper}>
                      <span style={{ ...styles.dot, animationDelay: "0s" }}>
                        .
                      </span>
                      <span style={{ ...styles.dot, animationDelay: "0.2s" }}>
                        .
                      </span>
                      <span style={{ ...styles.dot, animationDelay: "0.4s" }}>
                        .
                      </span>
                    </span>
                  </div>
                  <div style={styles.popupArrow}></div>
                </div>
              )}
            </div>
            <div>
              <p style={styles.playerLabel}>Bot</p>
              <p style={styles.playerScore}>{scores.bot}</p>
            </div>
          </div>

          <div style={styles.playerInfo}>
            <div style={{ textAlign: "right" }}>
              <p style={styles.playerLabel}>You</p>
              <p style={styles.playerScore}>{scores.player}</p>
            </div>
            <div style={{ ...styles.avatar, backgroundColor: "#FEF3C7" }}>
              <User color="#D97706" />
            </div>
          </div>
        </div>

        {boardSize.x > 3 && !gameResult && (
          <div style={styles.infoBox}>
            <svg style={styles.infoIcon} viewBox="0 0 24 24" fill="none">
              <circle cx="12" cy="12" r="10" stroke="#9333EA" strokeWidth="2" />
              <path
                d="M12 16v-4M12 8h.01"
                stroke="#9333EA"
                strokeWidth="2"
                strokeLinecap="round"
              />
            </svg>
            <p style={styles.infoText}>
              A diagonal win requires at least 3 cells.
            </p>
          </div>
        )}

        {gameResult && (
          <div
            style={{
              ...styles.resultBox,
              backgroundColor:
                gameResult === "D"
                  ? "#F3F4F6"
                  : gameResult === "O"
                  ? "#F3E8FF"
                  : "#FEF3C7",
              borderColor:
                gameResult === "D"
                  ? "#D1D5DB"
                  : gameResult === "O"
                  ? "#E9D5FF"
                  : "#FDE68A",
            }}
          >
            {gameResult === "O" && (
              <>
                <Bot color="#9333EA" />
                <div>
                  <h3 style={{ ...styles.resultTitle, color: "#7E22CE" }}>
                    Bot Wins!
                  </h3>
                </div>
              </>
            )}
            {gameResult === "X" && (
              <>
                <User color="#D97706" />
                <div>
                  <h3 style={{ ...styles.resultTitle, color: "#B45309" }}>
                    You Win!
                  </h3>
                </div>
              </>
            )}
            {gameResult === "D" && (
              <>
                <Handshake color="#374151" />
                <div>
                  <h3 style={{ ...styles.resultTitle, color: "#374151" }}>
                    It's a Draw!
                  </h3>
                </div>
              </>
            )}
          </div>
        )}

        <div style={styles.boardWrapper}>
          <div
            style={{
              ...styles.board,
              gridTemplateColumns: `repeat(${boardSize.x}, ${cellSize}px)`,
              gridTemplateRows: `repeat(${boardSize.y}, ${cellSize}px)`,
            }}
          >
            {board.map((row, rowIndex) =>
              row.map((cell, colIndex) => {
                return (
                  <button
                    key={`${rowIndex}-${colIndex}`}
                    onClick={() => handleCellClick(rowIndex, colIndex)}
                    style={{
                      ...styles.cell,
                      width: `${cellSize}px`,
                      height: `${cellSize}px`,
                      backgroundColor: matchingTiles.includes(
                        `cell-${rowIndex}${colIndex}`
                      )
                        ? getWinningBgColor()
                        : "transparent",
                    }}
                  >
                    {cell === "X" && (
                      <span style={{ ...styles.cellText, color: "#9333EA" }}>
                        X
                      </span>
                    )}
                    {cell === "O" && (
                      <span style={{ ...styles.cellText, color: "#D97706" }}>
                        O
                      </span>
                    )}
                  </button>
                );
              })
            )}
          </div>
        </div>

        <div style={styles.buttonRow}>
          {gameResult ? (
            <button
              onClick={handlePlayAgain}
              style={{ ...styles.button, backgroundColor: "#9333EA" }}
              onMouseEnter={(e) => {
                e.currentTarget.style.backgroundColor = "#7E22CE";
                e.currentTarget.style.boxShadow =
                  "0 10px 15px -3px rgba(0, 0, 0, 0.1)";
                e.currentTarget.style.transform = "translateY(-2px)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.backgroundColor = "#9333EA";
                e.currentTarget.style.boxShadow = "none";
                e.currentTarget.style.transform = "translateY(0)";
              }}
            >
              Play Again
            </button>
          ) : null}
          {!gameResult ? (
            <button
              onClick={handleReset}
              style={{ ...styles.button, backgroundColor: "#4B5563" }}
              onMouseEnter={(e) => {
                e.currentTarget.style.backgroundColor = "#374151";
                e.currentTarget.style.boxShadow =
                  "0 10px 15px -3px rgba(0, 0, 0, 0.1)";
                e.currentTarget.style.transform = "translateY(-2px)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.backgroundColor = "#4B5563";
                e.currentTarget.style.boxShadow = "none";
                e.currentTarget.style.transform = "translateY(0)";
              }}
            >
              Reset
            </button>
          ) : null}
        </div>

        <style>{`
          @keyframes bounce {
            0%, 60%, 100% {
              transform: translateY(0);
            }
            30% {
              transform: translateY(-8px);
            }
          }
        `}</style>
      </div>
    </div>
  );
};

const styles = {
  container: {
    minHeight: "100vh",
    backgroundColor: "#F9FAFB",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    padding: "32px",
  },
  gameWrapper: {
    width: "100%",
    maxWidth: "56rem",
  },
  gameHeader: {
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: "32px",
  },
  backButton: {
    width: "48px",
    height: "48px",
    backgroundColor: "white",
    borderRadius: "8px",
    boxShadow: "0 10px 15px -3px rgba(0, 0, 0, 0.1)",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    border: "none",
    cursor: "pointer",
    transition: "all 0.2s",
  },
  spacer: {
    width: "48px",
  },
  scoreCard: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    backgroundColor: "white",
    borderRadius: "8px",
    boxShadow: "0 10px 15px -3px rgba(0, 0, 0, 0.1)",
    padding: "16px",
    marginBottom: "32px",
  },
  playerInfo: {
    display: "flex",
    alignItems: "center",
    gap: "16px",
  },
  avatarWrapper: {
    position: "relative",
  },
  thinkingPopup: {
    position: "absolute",
    top: "-48px",
    left: "50%",
    transform: "translateX(-50%)",
    backgroundColor: "#1F2937",
    color: "white",
    padding: "8px 12px",
    borderRadius: "8px",
    boxShadow: "0 10px 15px -3px rgba(0, 0, 0, 0.3)",
    whiteSpace: "nowrap",
    animation: "slideDown 0.3s ease-out forwards",
  },
  thinkingContent: {
    display: "flex",
    alignItems: "center",
    gap: "4px",
  },
  thinkingText: {
    fontSize: "0.875rem",
  },
  dotsWrapper: {
    display: "flex",
    gap: "2px",
  },
  dot: {
    display: "inline-block",
    animation: "bounce 1.4s ease-in-out infinite",
  },
  popupArrow: {
    position: "absolute",
    bottom: "-4px",
    left: "50%",
    transform: "translateX(-50%) rotate(45deg)",
    width: "8px",
    height: "8px",
    backgroundColor: "#1F2937",
  },
  playerLabel: {
    fontSize: "0.875rem",
    color: "#4B5563",
    fontWeight: "500",
  },
  playerScore: {
    fontSize: "1.5rem",
    fontWeight: "bold",
    color: "#1F2937",
  },
  infoBox: {
    display: "flex",
    alignItems: "center",
    gap: "12px",
    backgroundColor: "#F3E8FF",
    border: "1px solid #E9D5FF",
    borderRadius: "8px",
    padding: "12px 16px",
    marginBottom: "24px",
    width: "fit-content",
    margin: "0 auto 24px",
  },
  infoIcon: {
    width: "24px",
    height: "24px",
    flexShrink: 0,
  },
  infoText: {
    fontSize: "0.875rem",
    color: "#6B21A8",
    margin: 0,
    lineHeight: "1.5",
  },
  boardWrapper: {
    display: "flex",
    justifyContent: "center",
    marginBottom: "32px",
  },
  board: {
    display: "grid",
    backgroundColor: "white",
    borderRadius: "8px",
    boxShadow: "0 10px 15px -3px rgba(0, 0, 0, 0.1)",
    overflow: "hidden",
  },
  cell: {
    border: "1px solid #D1D5DB",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    fontWeight: "bold",
    fontSize: "2rem",
    cursor: "pointer",
    transition: "all 0.2s",
    backgroundColor: "transparent",
  },
  cellText: {
    fontSize: "1.875rem",
    fontWeight: "bold",
  },
  buttonRow: {
    display: "flex",
    gap: "16px",
    justifyContent: "center",
  },
  button: {
    padding: "12px 32px",
    color: "white",
    borderRadius: "8px",
    fontWeight: "600",
    border: "none",
    cursor: "pointer",
    transition: "all 0.2s",
  },
  avatar: {
    width: "54px",
    height: "54px",
    borderRadius: "50%",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
  },
  icon: {
    width: "32px",
    height: "32px",
    strokeWidth: "2",
  },
  title: {
    fontSize: "2.25rem",
    fontWeight: "bold",
    color: "#1F2937",
    textAlign: "center",
    marginBottom: "48px",
  },
  resultBox: {
    display: "flex",
    alignItems: "center",
    gap: "16px",
    border: "2px solid",
    borderRadius: "12px",
    padding: "20px 24px",
    marginBottom: "24px",
    maxWidth: "600px",
    margin: "0 auto 24px",
  },
  resultTitle: {
    fontSize: "1.5rem",
    fontWeight: "bold",
    margin: "0 0 4px 0",
  },
};

export default Board;
