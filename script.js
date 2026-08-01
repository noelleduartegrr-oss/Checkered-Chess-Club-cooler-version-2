const members = [

    "KnightMaster",
    
    "PurplePawn",
    
    "ChessWizard",
    
    "QueenAttack",
    
    "CheckmateKing"
    
    ];
    
    
    function pickMember(){
    
    let winner =
    members[Math.floor(Math.random()*members.length)];
    
    
    document.getElementById("member").innerHTML =
    "🏆 " + winner;
    
    }