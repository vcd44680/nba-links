console.log('Loading player-pic component...');

Vue.component('player-pic', {
    props: {
        player: Number,
        team: Number,
        season: String,
        text: String
    },

    mounted() {
    },

    data () {
        return {
            basePlayerURL: "https://cdn.nba.com/headshots/nba/latest/1040x760/",
            baseTeamURL: "https://cdn.nba.com/logos/nba/"
        }
    },

    /*html */
    template: `
    <div style="max-width: 20rem;">
        <img style="max-width: 20rem;" v-if="player !== null" :src="basePlayerURL + player + '.png'" :alt="text">
        <img v-else-if="player === null" :src="baseTeamURL + team + '/global/L/logo.svg'" :alt="text">
        <h3>{{text}}</h3>
    </div>
    `
})