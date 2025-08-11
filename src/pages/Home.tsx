import Moodinput from "@/components/Moodinput"
import Moodoutput from "@/components/Moodoutput";
import { useState } from "react"

const Home = () => {

    const [mood, setMood] = useState("");
    const [subject, setSubject] = useState("");
    const [footer, setFooter] = useState("");
    const [generated, setGenerator] = useState(false);

    const handleGenerate = () => {
        const lowerMood = mood.toLowerCase();

        if (lowerMood.includes("happy")) {
            setSubject("Feeling Great Today !");
            setFooter("Keep smiling and spreading joy !");
        }
        else if (lowerMood.includes("sad")) {
            setSubject("It's Okay to Feel Sad, Just Another Tough Day");
            setFooter("Sending you positive vibes");
        }
        else if (lowerMood.includes("angry")) {
            setSubject("Need to Cool Down...");
            setFooter("Take a Deep Breath");
        }
        else {
            setSubject("Mood Update");
            setFooter("Catch You Later");
        }

        setGenerator(true);

    }

    const handleReset = () => {
        setMood("");
        setSubject("");
        setFooter("");
        setGenerator(false);
    }
    return (
        <div className='max-w-xl mx-auto mt-40 p-6 rounded-lg shadow-sm bg-white space-y-6'>
            <h2 className='text-2xl font-bold text-gray-800'>Moodmail Generator</h2>

            {!generated ? (
                <Moodinput mood={mood} setMood={setMood}
                onGenerate={handleGenerate}
                disabled={generated} />
            ): (
                <Moodoutput subject={subject} footer={footer} onReset={handleReset}
            />
            )}

           
        </div>

    )
}

export default Home