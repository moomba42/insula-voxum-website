const statusPlayers = document.getElementById('status-players');
const statusOnline = document.getElementById('status-online');

/**
 * Updates the DOM with the given information
 * @param isOnline {boolean}
 * @param onlinePlayers {number}
 * @param maxPlayers {number}
 */
const setStatus = function (isOnline, onlinePlayers, maxPlayers) {
    if(isOnline) {
        statusOnline.innerHTML = "ONLINE";
        statusOnline.classList.remove('offline');
    } else {
        statusOnline.innerHTML = "OFFLINE";
        statusOnline.classList.add('offline');
    }
    statusPlayers.innerHTML = onlinePlayers+"/"+maxPlayers+" online players";
}

/**
 * Queries the mcsrvstat website for status information about our server then updates the DOM
 * @returns {Promise<void>}
 */
const updateStatus = async function () {
    const response = await fetch("https://api.mcsrvstat.us/3/play.insulavoxum.com");
    const data = await response.json();
    const isOnline = data.online;
    const onlinePlayers = data.players?.online || 0;
    const maxPlayers = data.players?.max || 0;
    setStatus(isOnline, onlinePlayers, maxPlayers);
}

setStatus(true, 0, 8);
updateStatus().then();

