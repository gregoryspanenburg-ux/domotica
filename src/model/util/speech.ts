const utterance = new SpeechSynthesisUtterance();
utterance.lang = 'en-US';


export function speak(text: string) {
    if ('speechSynthesis' in window) {
        utterance.text = text;
        window.speechSynthesis.speak(utterance);
        console.log(speechSynthesis.getVoices());
    }
}