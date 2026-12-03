function maximumWealth(accounts: number[][]): number {
    let richest=0;
    for(let i=0;i<accounts.length;i++){
        let currentaccount =accounts[i].reduce((a,b)=>a+b)
        if(currentaccount>richest){
            richest =currentaccount;
        }
    }
    return richest;
};