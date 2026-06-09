import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";

function BikeViewer({ image }) {
    const mouseX = useMotionValue(0);

    const mouseY = useMotionValue(0);

    const rotateX = useSpring(useTransform(mouseY, [-300, 300], [10, -10]));

    const rotateY = useSpring(useTransform(mouseX, [-300, 300], [-15, 15]));

    function handleMove(e) {
        const rect = e.currentTarget.getBoundingClientRect();

        mouseX.set(e.clientX - rect.left - rect.width / 2);

        mouseY.set(e.clientY - rect.top - rect.height / 2);
    }

    return (
        <div
            className="
        perspective-[1500px]
        "
            onMouseMove={handleMove}
        >
            <motion.div
                style={{
                    rotateX,
                    rotateY,
                    transformStyle: "preserve-3d",
                }}
            >
                <img
                    src={image}
                    alt=""
                    className="
            w-full
            object-contain
            drop-shadow-[0_40px_60px_rgba(0,0,0,.8)]
            "
                />
            </motion.div>
        </div>
    );
}

export default BikeViewer;
