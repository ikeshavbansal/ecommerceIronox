import { motion } from "framer-motion";

import Button from "../../components/common/Button";

function HeroSection() {
    return (
        <section
            className="
                flex
                min-h-screen
                items-center
                justify-center
                "
        >
            <div
                className="
                mx-auto
                max-w-7xl
                px-6
                "
            >
                <motion.div
                    initial={{
                        opacity: 0,
                        y: 50,
                    }}
                    animate={{
                        opacity: 1,
                        y: 0,
                    }}
                    transition={{
                        duration: 0.8,
                    }}
                >
                    <h1
                        className="
                        text-center
                        text-6xl
                        font-bold
                        leading-tight
                        "
                    >
                        ENGINEERED FOR
                        <br />
                        THE ROAD AHEAD
                    </h1>

                    <p
                        className="
                        mt-6
                        text-center
                        text-xl
                        text-neutral-400
                        "
                    >
                        Premium bicycles built for performance, endurance, and
                        style.
                    </p>

                    <div
                        className="
                        mt-10
                        flex
                        justify-center
                        "
                    >
                        <Button>Explore Models</Button>
                    </div>
                </motion.div>
            </div>
        </section>
    );
}

export default HeroSection;
