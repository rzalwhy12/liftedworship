    import { MapPin, Clock } from 'lucide-react';
import Image from 'next/image';

    function App() {
    return (
        <div className="min-h-screen bg-linear-to-br from-blue-50 via-white to-blue-50 flex items-center justify-center p-4">
        <div className="max-w-4xl w-full">
            <div className="bg-white rounded-3xl shadow-2xl overflow-hidden">
            <div className="bg-linear-to-r from-blue-500 to-cyan-400 p-8 text-center">
                <h1 className="text-5xl md:text-6xl font-bold text-white mb-4 tracking-tight">
                YOU'RE INVITED!
                </h1>
                <div className="inline-block bg-yellow-400 text-gray-900 px-8 py-3 rounded-full text-2xl md:text-3xl font-extrabold shadow-lg transform hover:scale-105 transition-transform">
                FREE ENTRY!
                </div>
                <div className="mt-8">
                    <Image
                        src="/gambar.png"
                        alt="Event Image"
                        width={400}
                        height={300}
                        className="rounded-lg shadow-lg mx-auto"
                        priority
                    />
                </div>
            </div>

            <div className="p-8 md:p-12">
                <div className="mb-8">
                <h2 className="text-3xl font-bold text-gray-800 mb-6 text-center">
                    Balai Kota Batu
                </h2>

                <div className="bg-gray-50 rounded-2xl p-6 mb-6 border-2 border-blue-100">
                    <div className="flex items-center justify-center gap-3 mb-4">
                    <Clock className="w-8 h-8 text-blue-500" />
                    <p className="text-3xl font-bold text-gray-800">13.00 WIB</p>
                    </div>
                    <div className="mt-6">
                        <Image
                            src="/gambar2.png"
                            alt="Event Image 2"
                            width={400}
                            height={300}
                            className="rounded-lg shadow-lg mx-auto"
                        />
                    </div>
                </div>

                <div className="rounded-2xl overflow-hidden shadow-lg border-2 border-gray-200">
                    <iframe
                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d594.2814980980131!2d112.51293251624092!3d-7.86633879497405!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2e7887481c10aaa3%3A0x72d1ee5fca449d5d!2sBalaikota%20Among%20Tani!5e1!3m2!1sen!2sid!4v1762699747548!5m2!1sen!2sid"
                    width="100%"
                    height="400"
                    style={{ border: 0 }}
                    allowFullScreen={true}
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    className="w-full"
                    />
                </div>

                <div className="mt-6 flex items-center justify-center gap-2 text-gray-600">
                    <MapPin className="w-5 h-5 text-blue-500" />
                    <a
                    href="https://maps.google.com/?q=Balaikota+Among+Tani"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-blue-600 hover:text-blue-700 underline font-medium"
                    >
                    Open in Google Maps
                    </a>
                </div>
                </div>

                <div className="text-center mt-10 space-y-4">
                <p className="text-2xl md:text-3xl font-semibold text-gray-800">
                    Let's meet up
                </p>
                <p className="text-3xl md:text-4xl font-bold text-blue-600">
                    See you!
                </p>
                </div>
            </div>
            </div>
        </div>
        </div>
    );
    }

    export default App;
