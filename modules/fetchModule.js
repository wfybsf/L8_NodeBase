async function loadData(url) {
    const state = { data: [], isLoading: true, error: null };
    try {
        const response = await fetch(url);
        if (!response.ok) throw new Error(`HTTP ${response.status}`);
        state.data = await response.json();
        state.isLoading = false;
    } catch (err) {
        state.error = err;
        state.isLoading = false;
    }
    return state;
}
module.exports = { loadData };