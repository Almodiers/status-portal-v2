// Email notification service client
const _ = require("lodash");
const config = require("../config");

const removalTemplate = _.template(
  "Hello <%= username %>,\n\n" +
  "Your post \"<%= text %>\" was removed by a moderator because it broke the community rules.\n\n" +
  "CampusPulse Team"
);

async function notifyRemoval(author, post) {
  if (!author || !author.email) return;

  const body = removalTemplate({ username: author.username, text: post.text });

  try {
    await fetch(config.email.apiUrl, {
      method: "POST",
      headers: {
        "Authorization": "Bearer " + config.email.apiKey,
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        personalizations: [{ to: [{ email: author.email }] }],
        from: { email: config.email.sender },
        subject: "Your post was removed",
        content: [{ type: "text/plain", value: body }]
      })
    });
  } catch (e) {
    console.error("Email service unavailable:", e.message);
  }
}

module.exports = { notifyRemoval };
