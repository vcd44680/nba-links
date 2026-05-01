console.log('Loading search-bar component...');

Vue.component('search-bar', {
    props: {
        player: Number,
        team: Number,
        season: String
    },

    data() {
        return {
            list: null,
            loading: true,
            error: null,
            selectedTeamIndex: null,
            selectedPlayerIndex: null,
            teamMap: {
                1610612737: "Atlanta Hawks",
                1610612738: "Boston Celtics",
                1610612739: "Cleveland Cavaliers",
                1610612740: "New Orleans Pelicans",
                1610612741: "Chicago Bulls",
                1610612742: "Dallas Mavericks",
                1610612743: "Denver Nuggets",
                1610612744: "Golden State Warriors",
                1610612745: "Houston Rockets",
                1610612746: "Los Angeles Clippers",
                1610612747: "Los Angeles Lakers",
                1610612748: "Miami Heat",
                1610612749: "Milwaukee Bucks",
                1610612750: "Minnesota Timberwolves",
                1610612751: "Brooklyn Nets",
                1610612752: "New York Knicks",
                1610612753: "Orlando Magic",
                1610612754: "Indiana Pacers",
                1610612755: "Philadelphia 76ers",
                1610612756: "Phoenix Suns",
                1610612757: "Portland Trail Blazers",
                1610612758: "Sacramento Kings",
                1610612759: "San Antonio Spurs",
                1610612760: "Oklahoma City Thunder",
                1610612761: "Toronto Raptors",
                1610612762: "Utah Jazz",
                1610612763: "Memphis Grizzlies",
                1610612764: "Washington Wizards",
                1610612765: "Detroit Pistons",
                1610612766: "Charlotte Hornets"
            }
        };
    },
    mounted() {
        console.log('SearchBar component mounted with props:', {
            player: this.player,
            team: this.team,
            season: this.season
        });
        this.loadData();
    },
    watch: {
        player() {
            this.loadData();
        },
        team() {
            this.loadData();
        },
        season() {
            this.loadData();
        }
    },
    methods: {
        async loadData() {
            try {
                this.loading = true;
                this.error = null;
                this.list = null;
                console.log('Starting data load...');

                if (this.player !== undefined && this.player !== null) {
                    console.log('Fetching player teams for player ID:', this.player);
                    const res = await axios.get("http://localhost:8000/player/" + this.player + "/teams");
                    this.list = res.data;
                    this.list.sort(this.compareYear)
                    console.log('Player teams loaded successfully:', this.list);
                } else if (this.team !== undefined && this.team !== null && this.season !== undefined && this.season !== null) {
                    console.log('Fetching team roster for team:', this.team, 'season:', this.season);
                    const res = await axios.get("http://localhost:8000/team/" + this.team + "/roster/" + this.season);
                    this.list = res.data;
                    this.list.sort((a, b) => a[2] - b[2]) //sort by player number
                    console.log('Team roster loaded successfully:', this.list);
                } else {
                    console.log('No valid props provided for data loading');
                }
            } catch (err) {
                this.error = err.message;
                console.error('Error loading data:', err);
            } finally {
                this.loading = false;
                console.log('Data loading complete, loading =', this.loading);
            }
        },

        compareYear (a, b) {
            if (a[0] < b[0]) {
                return 1;
            }
            if (a[0] > b[0]) {
                return -1;
            }
            return 0;
        },

        addPlayer(items) { //items = [name, id]
            const payload = {
                id: items[1],
                name: items[0]
            };
            this.$emit('add-player', payload);
            console.log("player added", payload);
        },

        addTeam(items) { //items = [season, teamId]
            const payload = {
                season: items[0],
                team: items[1]
            };
            this.$emit('add-team', payload);
        },

        onTeamSelect() {
            const selected = this.list && this.list[this.selectedTeamIndex];
            if (selected) {
                this.addTeam(selected);
            }
        },

        onPlayerSelect() {
            const selected = this.list && this.list[this.selectedPlayerIndex];
            if (selected) {
                this.addPlayer(selected);
            }
        }
    },

     /*html */
    template: `
    <div>
        <div v-if="loading" style="color: blue;">Loading data...</div>
        <div v-if="error" style="color: red;">Error: {{ error }}</div>
        <div v-if="!loading && !error && list">
            <select v-if="player !== undefined && player !== null" v-model="selectedTeamIndex" @change="onTeamSelect">
                <option value="" selected disabled hidden>Select a team...</option>
                <option :value="index" v-for="(listItem, index) in list" :key="index">{{ listItem[0] }} {{ teamMap[listItem[1]] }}</option>
            </select>
            <select v-if="player === undefined || player === null" v-model="selectedPlayerIndex" @change="onPlayerSelect">
                <option value="" selected disabled hidden>Select a player...</option>
                <option :value="index" v-for="(listItem, index) in list" :key="listItem[1]">{{ listItem[0] }}</option>
            </select>
            <pre style="background: #f5f5f5; padding: 10px;">{{ JSON.stringify(list, null, 2) }}</pre>
        </div>
        <div v-if="!loading && !error && !list">
            <p>No data loaded yet.</p>
        </div>
    </div>
    `
});

console.log('SearchBar component registered successfully');
