(function(){
    'use strict';
    console.log('reading JS');

    //game
    const sections = document.querySelectorAll('section');

    /*
    s0 = gameintro
    s1 = gamescreen
    s2 = win screen
    */

    //switch to game screen
    document.querySelector('#playgame').addEventListener('click', function(){
        sections[0].className = "hidden";
        sections[1].className = "showing game screen";
    } );

    const startGame = document.querySelector('#startgame');
    const gameControl = document.querySelector('#gamecontrol');
    const game = document.querySelector('#game');
    const score = document.querySelector('#score');
    const actionArea = document.querySelector('#actions');

    

    const gameData = {
        /* knows how to pull right img based on number by applying array numbers 0+ to img folder items */
        dice: ['1die.png', '2die.png', '3die.png', 
            '4die.png', '5die.png', '6die.png'],
        players: ['Goldfinch', 'Chickadee'],
        score: [0, 0],
        roll1: 0,
        roll2: 0,
        rollSum: 0,
        index: 0,
        /* p1: 0, p2: 1. switches between 0 and 1 */
        gameEnd: 49
    };

    startGame.addEventListener('click', function(){
        gameData.index = Math.round(Math.random());
        console.log(gameData.index);

        gameControl.innerHTML = '<h2>The game has started.</h2>';
        gameControl.innerHTML += '<button id="quit">Quit game?</button>';
        /* if you use ' outside, use " for id/class */

        document.querySelector('#quit').addEventListener('click', function(){
            location.reload();
            /* resets page */
        } );

        //console.log('set up the turn');
        setUpTurn();
        /* calls the following function */
    } );

    function setUpTurn(){
        game.innerHTML = `<h3>Roll the dice for the ${gameData.players[gameData.index]}:</h3>`;
        /* gets selected player based on index #*/
        actionArea.innerHTML = '<button id="roll">Roll the dice</button>';

        document.querySelector('#roll').addEventListener('click', function(){
            console.log('roll the dice');
            throwDice();
            /* calls the following function */
        } );
    }

    function throwDice(){
        actionArea.innerHTML = '';
        /* input depends on following script */
        gameData.roll1 = Math.floor(Math.random() * 6) + 1;
        gameData.roll2 = Math.floor(Math.random() * 6) + 1;
        /* Math.floor rounds down, Math.ceil rounds up but could lead to a 0 */

        game.innerHTML = `<h3>Roll the dice for the ${gameData.players[gameData.index]}:</3>`;
        game.innerHTML += `<img src="images/${gameData.dice[gameData.roll1-1]}"> <img src="images/${gameData.dice[gameData.roll2-1]}">`;

        gameData.rollSum = gameData.roll1 + gameData.roll2;
        //console.log(`${gameData.roll1} and ${gameData.roll2}`);
        /* shows numbers in console */

        if(gameData.rollSum === 2){
            //console.log('SNAKE EYES!');
            game.innerHTML += '<p>Oh snap! Eagle eyes!</p>';
            // reset player score to zero
            gameData.score[gameData.index] = 0;
            // change players
            gameData.index ? (gameData.index = 0) : (gameData.index = 1);
            /* if it's the first one it's true, if it's the second one it's false */
            showCurrentScore();
            setTimeout( setUpTurn, 2500 );
        } else if(gameData.roll1 === 1 || gameData.roll2 === 1){
            /* ternary operator below changes players */
            gameData.index ? (gameData.index = 0) : (gameData.index = 1);

            game.innerHTML += `<p>You rolled a one! Switching to ${gameData.players[gameData.index]}.</p>`;
            setTimeout( setUpTurn, 2500 );

            console.log('one of your two dice was a one');
        } else {
            gameData.score[gameData.index] = gameData.score[gameData.index] + gameData.rollSum;

            actionArea.innerHTML = '<button id="rollagain">Roll again</button><button id="pass">End turn</button>';
            
            document.querySelector('#rollagain').addEventListener('click', function(){
                throwDice();
            } );

            document.querySelector('#pass').addEventListener('click', function(){
                gameData.index ? (gameData.index = 0) : (gameData.index = 1);
                setUpTurn();
            } );

            //console.log('neither die was a one, game continues');
        }
        checkWinningCondition();
    }

    function checkWinningCondition(){
        /* if current player score is greater than win threshold */
        if(gameData.score[gameData.index] > gameData.gameEnd){
            score.innerHTML = `<h2>${gameData.players[gameData.index]} wins with ${gameData.score[gameData.index]} seeds!</h2>`;
            actionArea.innerHTML = '';

            document.querySelector('#quit').innerHTML = 'Start a new game?';
        } else {
            /* show current score */
            showCurrentScore();
        }
    }

    function showCurrentScore(){
        score.innerHTML = `<p>Current score: <strong>${gameData.players[0]}: ${gameData.score[0]}</strong> and <strong>${gameData.players[1]}: ${gameData.score[1]}</strong></p>`;
    }

    //audio
    function playAudio(){
        const bttnClick = document.querySelector('#buttonclick');
        bttnClick.play()
    }
    const buttons = document.querySelectorAll('button');
    buttons.forEach((button) => {
        button.addEventListener('click', playAudio)
    } )

})();