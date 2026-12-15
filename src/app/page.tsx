import Nav from "@/components/Nav";
import InputLayer from "@/components/layers/InputLayer";
import ConvolutionalLayer from "@/components/layers/ConvolutionalLayer";
import PoolingLayer from "@/components/layers/PoolingLayer";
import FullyConnectedLayer from "@/components/layers/FullyConnectedLayer";
import OutputLayer from "@/components/layers/OutputLayer";

// The page follows a CNN: input → convolution → pooling → dense → output.
export default function Home() {
    return (
        <>
            <Nav />
            <main>
                <InputLayer />
                <ConvolutionalLayer />
                <PoolingLayer />
                <FullyConnectedLayer />
                <OutputLayer />
            </main>
        </>
    );
}
