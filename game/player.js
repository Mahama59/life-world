// Life World - Player System

export const playerData = {
    name: "New Player",
    age: 18,

    money: 500,

    health: 100,
    energy: 100,
    hunger: 100,
    happiness: 100,

    education: "None",
    career: "Unemployed",

    skills: {
        communication: 0,
        fitness: 0,
        programming: 0,
        business: 0,
        driving: 0
    },

    inventory: [],

    home: null,

    vehicles: [],

    relationships: [],

    lifeHistory: []
};


// Change player name
export function setPlayerName(name) {
    playerData.name = name;
}


// Add money
export function addMoney(amount) {
    playerData.money += amount;
}


// Spend money
export function spendMoney(amount) {

    if (playerData.money < amount) {
        return false;
    }

    playerData.money -= amount;

    return true;
}


// Increase a skill
export function increaseSkill(skill, amount = 1) {

    if (playerData.skills[skill] === undefined) {
        return;
    }

    playerData.skills[skill] += amount;
}


// Add event to life history
export function addLifeEvent(event) {

    playerData.lifeHistory.push({
        event: event,
        date: new Date().toISOString()
    });
}