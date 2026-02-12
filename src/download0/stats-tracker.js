// JavaScript version of stats-tracker.ts

class StatsTracker {
    constructor() {
        this.stats = {};
    }

    addStat(statName, value) {
        if (!this.stats[statName]) {
            this.stats[statName] = 0;
        }
        this.stats[statName] += value;
    }

    getStat(statName) {
        return this.stats[statName] || 0;
    }

    resetStat(statName) {
        delete this.stats[statName];
    }

    getAllStats() {
        return this.stats;
    }
}

// Example Usage:
const tracker = new StatsTracker();
tracker.addStat('points', 10);
console.log(tracker.getStat('points')); // 10

