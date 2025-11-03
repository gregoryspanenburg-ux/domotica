import SpeechRecognition, {useSpeechRecognition} from 'react-speech-recognition';
import {speak} from "@/model/util/speech.ts";
import {useEffect} from "react";
import {useScenes} from "@/hooks/useScenes.ts";
import {useSceneActivation} from "@/hooks/useSceneActivation.ts";
import { motion } from "framer-motion";

interface VoicePageProps {
    setTitle: (title: string) => void
}

export function VoicePage({setTitle} : VoicePageProps) {

    const {
        transcript,
        listening,
        resetTranscript,
        browserSupportsSpeechRecognition
    } = useSpeechRecognition()

    const {scenes} = useScenes()
    const {activateScene, deactivateScene} = useSceneActivation()

    useEffect(() => {
        setTitle("Voice Assistant")
    }, [setTitle])

    useEffect(() => {
        if(!listening && transcript.length > 1) {
            const voiceArguments = transcript?.split(" ")
            const command = voiceArguments[0]
            const argument = voiceArguments?.splice(1,voiceArguments?.length).toString().replaceAll(",", " ")

            if(command === "activate"){
                const sceneToActiate = scenes?.find((scene) => scene.name.toLowerCase().replaceAll(" ","") === argument.toLowerCase().replaceAll(" ", ""))

                if(sceneToActiate != undefined) {
                    activateScene(sceneToActiate)
                    speak(`Activating: ${sceneToActiate.name}`)
                } else{
                    speak(`Could not find scene ${argument}`)
                }
            } else if(command === "deactivate"){
                const sceneToDeactivate = scenes?.find((scene) => scene.name.toLowerCase().replaceAll(" ","") === argument.toLowerCase().replaceAll(" ", ""))

                if(sceneToDeactivate != undefined) {
                    deactivateScene(sceneToDeactivate)
                    speak(`Deactivating: ${sceneToDeactivate.name}`)
                } else{
                    speak(`Could not find scene ${argument}`)
                }
            }

            return resetTranscript()
        }

    })

    setTitle("Voice Assistant")

    if (!browserSupportsSpeechRecognition) {
        return <span>Browser doesn't support speech recognition.</span>;
    }

    return (
        <div className="h-full w-full flex items-center justify-center p-6 bg-[var(--background)]">
            <div className="relative h-96 w-96 flex flex-col items-center justify-center bg-[var(--card)] rounded-xl shadow-xl border border-[var(--ring)]">
                <motion.div
                    animate={{ scale: listening ? 1.1 : 1 }}
                    transition={{ duration: 0.3, repeat: listening ? Infinity : 0, repeatType: "reverse" }}
                    className="absolute top-0 left-0 w-full h-full rounded-xl border-[var(--primary)] border-4 shadow-[0_0_40px_var(--primary)]"
                />

                <button
                    onClick={() => SpeechRecognition.startListening({continuous: false})}
                    className="relative z-10 flex items-center justify-center h-32 w-32 rounded-full bg-gradient-to-br from-[var(--primary)] to-[var(--secondary)] shadow-lg hover:scale-105 transition-transform duration-200"
                >
                    <div className={`h-20 w-20 rounded-full bg-[var(--accent)] flex items-center justify-center text-[var(--primary-foreground)] font-bold text-lg animate-pulse`}>
                        🎙
                    </div>
                </button>

                <motion.p
                    className="mt-6 text-center text-[var(--foreground)]"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5 }}
                >
                    {transcript || "Click to activate voice assistant"}
                </motion.p>

                <div className="absolute bottom-6 text-gray-500 text-xs">
                    <p>To (de)activate scene say: "(de)activate [scene name]"</p>
                </div>
            </div>
        </div>
    );
}