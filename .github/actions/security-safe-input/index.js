const core = require("@actions/core");

const run = async () => {
    try {
        const title = core.getInput('pr-title');

        if (title.startsWith("feat")) {
            core.info("PR is a feature");
        } else {
            core.setFailed("PR is not a feature");
        }
    } catch(e) {
        core.setFailed(e.message);
    }
};

run();
