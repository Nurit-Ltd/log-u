'use client';
import { FiArrowLeft, FiArrowRight } from 'react-icons/fi';
import { useState } from 'react';
import { motion } from 'framer-motion';
const steps = [1, 2, 3, 4, 5];
const techOptions = ['React.js', 'Next.js', 'Tailwind CSS', 'JavaScript','Bootstrap','Node.js','Express'];
const additionalTech = ['HTML+', 'CSS+','ES6+'];
export default function Configurator() {
  const [currentStep, setCurrentStep] = useState(1);
  const [selectedOption, setSelectedOption] = useState(null);
  const [projectDetails, setProjectDetails] = useState('');
  const [selectedTech, setSelectedTech] = useState([]);
  const [userInfo, setUserInfo] = useState({ name: '', email: '', message: '' });

  const handleNext = () => {
    if (currentStep < steps.length) setCurrentStep(currentStep + 1);
  };

  const handlePrev = () => {
    if (currentStep > 1) setCurrentStep(currentStep - 1);
  };

  const toggleTechSelection = (tech) => {
    setSelectedTech((prev) =>
      prev.includes(tech) ? prev.filter((t) => t !== tech) : [...prev, tech]
    );
  };

  return (
    <div className="flex  flex-col items-center justify-center min-h-screen bg-[#030E21] text-white p-6">
      <span className="text-sm mb-2 py-1 px-3 bg-gradient-to-r from-blue-600 to-pink-800 bg-clip-text text-transparent">
        Contact
      </span>
      <h1 className="text-2xl md:text-4xl font-regular text-center mb-6 px-[450px]">
        Hi there! Use our configurator & start building.
      </h1>

      <div className="flex items-center space-x-4 mb-6">
        {steps.map((step) => (
          <div key={step} className="flex items-center">
            <motion.div
              className={`w-10 h-10 flex items-center justify-center rounded-full border-2 transition-all duration-300 ${
                step <= currentStep ? 'border-blue-500 bg-blue-500' : 'border-gray-600'
              }`}
              initial={{ scale: 0.8 }}
              animate={{ scale: 1 }}
            >
              {step}
            </motion.div>
            {step !== steps.length && <div className="w-12 h-[2px] bg-gray-600"></div>}
          </div>
        ))}
      </div>
     <p className='pb-5'>Answer a few quick questions and let’s build something great together</p>
  
      <div className="w-full max-w-lg">
        {currentStep === 1 && (
          <div className="flex flex-col md:flex-row space-y-4 md:space-y-0 md:space-x-4">
            <label className={`flex items-center px-5 py-2 rounded-full transition border cursor-pointer ${
                selectedOption === 'product' ? 'bg-gray-600 text-white border-gray-600' : 'bg-[#030E21] border-gray-500'
              }`}>
              <input 
                type="radio" 
                name="option" 
                value="product" 
                className="hidden"
                onChange={() => setSelectedOption('product')} 
                checked={selectedOption === 'product'}
              />
              <div className={`w-5 h-5 mr-3 flex items-center justify-center border rounded-full ${
                selectedOption === 'product' ? 'bg-gray-200 border-white' : 'border-gray-400'
              }`}></div>
              I want to create a product
            </label>
            
            <label className={`flex items-center px-5 py-2 rounded-full transition border cursor-pointer ${
                selectedOption === 'talent' ? 'bg-gray-600  text-white border-gray-600' : 'bg-[#030E21] border-gray-500'
              }`}>
              <input 
                type="radio" 
                name="option" 
                value="talent" 
                className="hidden"
                onChange={() => setSelectedOption('talent')} 
                checked={selectedOption === 'talent'}
              />
              <div className={`w-5 h-5 mr-3 flex items-center justify-center border rounded-full ${
                selectedOption === 'talent' ? 'bg-gray-200 border-white' : 'border-gray-400 '
              }`}></div>
              I need top-notch talent
            </label>
          </div>
        )}

        {currentStep === 2 && (
          <textarea 
            className="w-full p-3 rounded bg-gray-800 text-white border border-gray-600"
            rows="4"
            placeholder="Describe your project..."
            value={projectDetails}
            onChange={(e) => setProjectDetails(e.target.value)}
          />
        )}

        {currentStep === 3 && (
          <div className="grid grid-cols-3 gap-4">
            {techOptions.map((tech) => (
              <label key={tech} className="flex items-center space-x-3 cursor-pointer px-2 py-1 rounded-lg shadow-md bg-blue-950">
                <input 
                  type="checkbox" 
                  checked={selectedTech.includes(tech)}
                  onChange={() => toggleTechSelection(tech)}
                  className="hidden"
                />
                <div className={`w-5 h-5 border rounded-full flex items-center justify-center ${
                  selectedTech.includes(tech) ? 'bg-blue-600 border-blue-600' : 'border-gray-400'
                }`}></div>
                <span>{tech}</span>
              </label>
            ))}
          </div>
        )}

        {currentStep === 4 && (
          <div className="grid grid-cols-3 gap-4">
            {additionalTech.map((tech) => (
              <label key={tech} className="flex items-center space-x-3 cursor-pointer px-2 py-1 rounded-lg shadow-md bg-blue-950">
                <input 
                  type="checkbox" 
                  checked={selectedTech.includes(tech)}
                  onChange={() => toggleTechSelection(tech)}
                  className="hidden"
                />
                <div className={`w-5 h-5 border rounded-full flex items-center justify-center ${
                  selectedTech.includes(tech) ? 'bg-blue-600 border-blue-600' : 'border-gray-400'
                }`}></div>
                <span>{tech}</span>
              </label>
            ))}
          </div>
        )}

        {currentStep === 5 && (
          <div className="space-y-4">
            <input type="text" placeholder="Your Name" className="w-full p-3 rounded bg-gray-800 text-white border border-gray-600" onChange={(e) => setUserInfo({ ...userInfo, name: e.target.value })} />
            <input type="email" placeholder="Your Email" className="w-full p-3 rounded bg-gray-800 text-white border border-gray-600" onChange={(e) => setUserInfo({ ...userInfo, email: e.target.value })} />
            <textarea placeholder="Your Message" className="w-full p-3 rounded bg-gray-800 text-white border border-gray-600" rows="4" onChange={(e) => setUserInfo({ ...userInfo, message: e.target.value })}></textarea>
          </div>
        )}
      </div>

      <div className="flex justify-end w-full max-w-lg mt-6">
        {currentStep > 1 && (
          <button onClick={handlePrev} className="flex items-center px-3 py-2 bg-gray-700 text-white rounded-lg hover:bg-gray-800 transition">
            <FiArrowLeft className="mr-2" /> Previous
          </button>
        )}
        {selectedOption && currentStep < 5 && (
          <button onClick={handleNext} className="flex items-center px-3 py-2 ml-4 bg-gray-700 text-white rounded-lg hover:bg-gray-800 transition">
            Next <FiArrowRight className="ml-2" />
          </button>
        )}
      </div>
    </div>
  );
}
