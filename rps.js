function getComputerChoice ()
{
    let Random = Math.random() * 3;
    if (Random <= 1)
    {
        return "rock";
    }
    else if (Random <= 2)
    {
        return "paper";
    }
    else
    {
        return "scissors";
    }
}
function getHumanChoice ()
{
    let userChoice = prompt("Rock, Paper, or Scissors?");
    if (userChoice.toLowerCase() == "rock")
    {
        return "rock";
    }
    else if (userChoice.toLowerCase() == "paper")
    {
        return "paper";
    }
     else if (userChoice.toLowerCase() == "scissors")
    {
        return "scissors";
    }
     else
    {
        return "invalid";
    }
}







function playGame ()
{
        let humanScore = 0;
        let computerScore = 0;
    for (let i = 1; i <= 5; i++)
    {
        let humanChoice = getHumanChoice();
        let computerChoice = getComputerChoice();


            function playRound (humanChoice, computerChoice)
        {
            if (humanChoice == "paper" && computerChoice == "scissors")
                {
                    return "lost";
                }
            else if (humanChoice == "paper" && computerChoice == "rock")
                {
                    return "won";
                }
            else if (humanChoice == "paper" && computerChoice == "paper")
                {
                    return "tie";
                }
            else if (humanChoice == "scissors" && computerChoice == "rock")
                {
                    return "lost";
                }
            else if (humanChoice == "scissors" && computerChoice == "paper")
                {
                    return "won";
                }
            else if (humanChoice == "scissors" && computerChoice == "scissors")
                {
                    return "tie";
                }
            else if (humanChoice == "rock" && computerChoice == "rock")
                {
                    return "tie";
                }
            else if (humanChoice == "rock" && computerChoice == "paper")
                {
                    return "lost";
                }
            else if (humanChoice == "rock" && computerChoice == "scissors")
                {
                    return "won";
                }
        }

        let winResult = playRound(humanChoice, computerChoice);
    
        console.log(playRound(humanChoice, computerChoice));
        if (winResult == "won")
            {
                humanScore++;
            }
        else if (winResult == "lost")
            {
                computerScore++;
            }      
        console.log(`Computer Score: ${computerScore}\nHuman Score: ${humanScore}`);
    }
    
    
}

playGame();