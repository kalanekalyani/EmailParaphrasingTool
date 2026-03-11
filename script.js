function paraphraseEmail() {
    const input = document.getElementById("emailInput").value.trim();
    const output = document.getElementById("outputText");

    if (input === "") {
        output.innerText = "Please enter your email content.";
        return;
    }

    const email = generateProfessionalEmail(input);
    output.innerText = email;
}

function generateProfessionalEmail(userText) {

    userText = grammarFix(cleanText(userText));

    const subject = generateSubject(userText);
    const body = generateBody(userText);

    return `Subject: ${subject}

Dear Sir/Madam,

I hope this email finds you well.

${body}

I would greatly appreciate your prompt response regarding this matter.

Thank you for your time and consideration.

Sincerely,
[Your Name]
[Your Contact Information]`;
}

function cleanText(text) {
    return text.replace(/\s+/g, " ").trim();
}

function grammarFix(text){

text = text.replace(/\bi\b/g,"I");
text = text.replace(/\bdont\b/g,"don't");
text = text.replace(/\bcant\b/g,"can't");
text = text.replace(/\bim\b/g,"I'm");
text = text.replace(/\bpls\b/g,"please");
text = text.replace(/\bplz\b/g,"please");

return text;
}

function generateSubject(text) {

    const lower = text.toLowerCase();

    if (lower.includes("file"))
        return "Request for File";

    if (lower.includes("report"))
        return "Request for Report";

    if (lower.includes("leave"))
        return "Leave Application";

    if (lower.includes("meeting"))
        return "Request for Meeting";

    return "Request Regarding Information";
}

function generateBody(text) {

    const lowerText = text.toLowerCase();

    if (lowerText.includes("file")) {
        return "I kindly request you to share the required file at your earliest convenience.";
    }

    if (lowerText.includes("report")) {
        return "I kindly request you to provide the report at your earliest convenience.";
    }

    if (lowerText.includes("leave")) {

        const date = detectRelativeDate(text) || detectDateRange(text);
        const days = detectDays(text);
        const reason = detectReason(text);

        return `I would like to formally request leave ${date ? "from " + date : ""} ${days ? "for " + days : ""} due to ${reason}.

During this period, I will ensure that my responsibilities and pending tasks are properly managed.

Kindly grant me leave for the mentioned duration. I would be grateful for your approval.`;
    }

    if (lowerText.includes("meeting")) {
        return "I would like to request a meeting at a convenient time to discuss this matter further.";
    }

    return "I kindly request you to look into the above matter and provide the necessary assistance.";
}

function detectRelativeDate(text){

const lower = text.toLowerCase()

if(lower.includes("today"))
return "today"

if(lower.includes("tomorrow"))
return "tomorrow"

if(lower.includes("next monday"))
return "next Monday"

if(lower.includes("next tuesday"))
return "next Tuesday"

if(lower.includes("next wednesday"))
return "next Wednesday"

return ""
}

function detectDateRange(text){

const match = text.match(/(\d{1,2})\s*[-–]\s*(\d{1,2})\s*(january|february|march|april|may|june|july|august|september|october|november|december)/i)

if(match)
return `${match[1]} to ${match[2]} ${match[3]}`

return ""
}

function detectDays(text){

const match = text.match(/(\d+)\s*(day|days)/i)

if(match)
return match[0]

return ""
}

function detectReason(text){

const lower = text.toLowerCase()

if(lower.includes("fever") || lower.includes("sick") || lower.includes("ill"))
return "health issues"

if(lower.includes("exam"))
return "an examination"

if(lower.includes("wedding") || lower.includes("marriage"))
return "a family wedding"

if(lower.includes("function"))
return "a family function"

return "personal reasons"
}

function copyOutput() {

    const outputText = document.getElementById("outputText").innerText;

    if (!outputText) {
        alert("Nothing to copy!");
        return;
    }

    navigator.clipboard.writeText(outputText)
        .then(() => alert("Copied successfully!"))
        .catch(() => alert("Copy failed."));
}