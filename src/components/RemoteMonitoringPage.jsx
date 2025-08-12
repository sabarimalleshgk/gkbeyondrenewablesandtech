import React from 'react';
import { Link } from 'react-router-dom';
import { 
  CpuChipIcon, 
  ChartBarIcon, 
  BellAlertIcon, 
  DocumentChartBarIcon,
  ShieldCheckIcon,
  ArrowsPointingOutIcon
} from '@heroicons/react/24/outline';

const RemoteMonitoringPage = () => {
  const services = [
    {
      icon: CpuChipIcon,
      title: "Comprehensive System Monitoring",
      description: "24/7 surveillance of critical plant parameters including power consumption, equipment status, and operational efficiency"
    },
    {
      icon: ChartBarIcon,
      title: "Real-time Performance Dashboards",
      description: "Customizable visualization of plant operations with drill-down analytics for every subsystem"
    },
    {
      icon: BellAlertIcon,
      title: "Predictive Fault Detection",
      description: "AI-powered anomaly detection triggering immediate alerts for potential failures before they occur"
    },
    {
      icon: DocumentChartBarIcon,
      title: "Automated Reporting System",
      description: "Daily/Monthly/Annual performance reports with actionable insights and maintenance recommendations"
    },
    {
      icon: ShieldCheckIcon,
      title: "Cybersecurity Integration",
      description: "Industrial-grade security protocols protecting your operational data and control systems"
    },
    {
      icon: ArrowsPointingOutIcon,
      title: "Scalable Infrastructure",
      description: "Modular architecture supporting plants from 50kW to multi-megawatt operations"
    }
  ];

  const monitoringProcess = [
    {
      step: 1,
      title: "System Integration",
      description: "Seamless connection with your existing plant infrastructure through secure protocols"
    },
    {
      step: 2,
      title: "Continuous Data Acquisition",
      description: "Real-time collection of operational parameters from all critical systems"
    },
    {
      step: 3,
      title: "Advanced Analytics Processing",
      description: "Machine learning algorithms processing data streams for performance optimization"
    },
    {
      step: 4,
      title: "Actionable Outputs",
      description: "Automated reports, maintenance alerts, and efficiency recommendations delivered to your team"
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-amber-100 to-amber-800">
      {/* Hero Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="text-center">
          <h1 className="text-4xl md:text-5xl font-extrabold text-gray-900 tracking-tight">
            <span className="block">Industrial Plant Remote Monitoring</span>
            <span className="block text-blue-700 mt-2">Precision Oversight for Critical Infrastructure</span>
          </h1>
          <p className="mt-6 max-w-3xl mx-auto text-xl text-gray-600">
            Enterprise-grade monitoring solutions designed for large-scale industrial facilities. 
            Gain complete operational visibility, prevent downtime, and optimize performance.
          </p>
        </div>
      </div>

      {/* Core Services */}
      <div className="bg-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-base text-blue-700 font-semibold tracking-wide uppercase">Industrial Monitoring Solutions</h2>
            <p className="mt-2 text-3xl leading-8 font-extrabold tracking-tight text-gray-900 sm:text-4xl">
              Mission-Critical Plant Oversight
            </p>
            <p className="mt-4 max-w-2xl text-xl text-gray-600 mx-auto">
              Comprehensive monitoring infrastructure designed for power plants, manufacturing facilities, 
              and industrial complexes
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
            {services.map((service, idx) => (
              <div 
                key={idx} 
                className="bg-gradient-to-br from-blue-50 to-indigo-50 rounded-xl p-8 shadow-md hover:shadow-lg transition-all duration-300"
              >
                <div className="flex items-center mb-6">
                  <div className="flex-shrink-0 bg-blue-600 rounded-lg p-3">
                    <service.icon className="h-8 w-8 text-white" />
                  </div>
                  <h3 className="ml-4 text-xl font-bold text-gray-900">{service.title}</h3>
                </div>
                <p className="text-gray-700">{service.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Monitoring Process */}
      <div className="py-16 bg-gradient-to-r from-gray-50 to-blue-50">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-extrabold text-gray-900 sm:text-4xl">
              Our Monitoring Methodology
            </h2>
            <p className="mt-4 max-w-2xl text-xl text-gray-600 mx-auto">
              A systematic approach to industrial plant surveillance
            </p>
          </div>

          <div className="relative">
            {/* Vertical line */}
            <div className="hidden md:block absolute left-1/2 transform -translate-x-1/2 h-full w-0.5 bg-blue-200"></div>
            
            <div className="space-y-12">
              {monitoringProcess.map((process, idx) => (
                <div 
                  key={idx} 
                  className={`relative flex flex-col md:flex-row ${idx % 2 === 0 ? 'md:flex-row-reverse' : ''}`}
                >
                  <div className="flex justify-center md:justify-start md:w-1/2 mb-4 md:mb-0">
                    <div className="flex items-center justify-center w-16 h-16 rounded-full bg-blue-600 text-white text-xl font-bold z-10">
                      {process.step}
                    </div>
                  </div>
                  
                  <div className="md:w-1/2 p-6 bg-white rounded-xl shadow-md">
                    <h3 className="text-xl font-bold text-gray-900 mb-2">{process.title}</h3>
                    <p className="text-gray-600">{process.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Fault Management System */}
      <div className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="lg:grid lg:grid-cols-2 lg:gap-16 items-center">
            <div>
              <h2 className="text-3xl font-extrabold text-gray-900 sm:text-4xl">
                Advanced Fault Management
              </h2>
              <p className="mt-4 text-lg text-gray-600">
                Our system proactively identifies and classifies operational anomalies before they escalate
              </p>
              
              <div className="mt-8 space-y-6">
                <div className="flex items-start">
                  <div className="flex-shrink-0 mt-1">
                    <div className="flex items-center justify-center h-6 w-6 rounded-md bg-green-500 text-white">
                      ✓
                    </div>
                  </div>
                  <div className="ml-4">
                    <h3 className="text-lg font-medium text-gray-900">Multi-level Alert System</h3>
                    <p className="mt-1 text-gray-600">
                      Critical alerts categorized by severity with escalation protocols
                    </p>
                  </div>
                </div>
                
                <div className="flex items-start">
                  <div className="flex-shrink-0 mt-1">
                    <div className="flex items-center justify-center h-6 w-6 rounded-md bg-green-500 text-white">
                      ✓
                    </div>
                  </div>
                  <div className="ml-4">
                    <h3 className="text-lg font-medium text-gray-900">Root Cause Analysis</h3>
                    <p className="mt-1 text-gray-600">
                      Detailed diagnostic reports identifying failure origins and contributing factors
                    </p>
                  </div>
                </div>
                
                <div className="flex items-start">
                  <div className="flex-shrink-0 mt-1">
                    <div className="flex items-center justify-center h-6 w-6 rounded-md bg-green-500 text-white">
                      ✓
                    </div>
                  </div>
                  <div className="ml-4">
                    <h3 className="text-lg font-medium text-gray-900">Automated Response Protocols</h3>
                    <p className="mt-1 text-gray-600">
                      Pre-configured safety measures triggered during critical events
                    </p>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="mt-10 lg:mt-0">
              <div className="bg-gray-800 rounded-xl p-6 shadow-xl">
                <div className="flex justify-between items-center mb-4">
                  <div className="text-sm font-medium text-gray-300">Plant Monitoring Dashboard</div>
                  <div className="flex space-x-2">
                    <div className="h-3 w-3 rounded-full bg-red-400"></div>
                    <div className="h-3 w-3 rounded-full bg-yellow-400"></div>
                    <div className="h-3 w-3 rounded-full bg-green-400"></div>
                  </div>
                </div>
                
                <div className="bg-gray-900 rounded-lg p-4">
                  {/* Dashboard visualization */}
                  <div className="grid grid-cols-4 gap-4 mb-4">
                    <div className="bg-blue-500 rounded h-16 flex items-center justify-center text-white font-medium">Main Grid</div>
                    <div className="bg-green-500 rounded h-16 flex items-center justify-center text-white font-medium">Turbines</div>
                    <div className="bg-yellow-500 rounded h-16 flex items-center justify-center text-white font-medium">Cooling</div>
                    <div className="bg-red-500 rounded h-16 flex items-center justify-center text-white font-medium">⚠️ Transformer</div>
                  </div>
                  
                  <div className="bg-gray-700 rounded p-3 mb-3">
                    <div className="flex justify-between text-sm text-gray-300 mb-1">
                      <span>Power Output</span>
                      <span>48.7MW / 50MW</span>
                    </div>
                    <div className="w-full bg-gray-600 rounded-full h-2.5">
                      <div className="bg-green-400 h-2.5 rounded-full" style={{width: '97%'}}></div>
                    </div>
                  </div>
                  
                  <div className="bg-gray-700 rounded p-3">
                    <div className="text-red-400 text-sm font-medium flex items-center">
                      <BellAlertIcon className="h-4 w-4 mr-2" />
                      Alert: Transformer T-3 temperature critical (92°C)
                    </div>
                  </div>
                </div>
                
                <div className="mt-4 text-xs text-gray-400">
                  <div className="flex space-x-4">
                    <div className="flex items-center">
                      <div className="h-3 w-3 rounded-full bg-green-400 mr-1"></div>
                      <span>Normal</span>
                    </div>
                    <div className="flex items-center">
                      <div className="h-3 w-3 rounded-full bg-yellow-400 mr-1"></div>
                      <span>Warning</span>
                    </div>
                    <div className="flex items-center">
                      <div className="h-3 w-3 rounded-full bg-red-500 mr-1"></div>
                      <span>Critical</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Report Samples */}
      <div className="py-16 bg-gradient-to-br from-blue-50 to-indigo-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-extrabold text-gray-900 sm:text-4xl">
              Comprehensive Reporting System
            </h2>
            <p className="mt-4 max-w-2xl text-xl text-gray-600 mx-auto">
              Actionable intelligence delivered through automated report generation
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-white rounded-xl shadow-lg p-6 transform hover:-translate-y-2 transition duration-300">
              <div className="bg-blue-100 w-12 h-12 rounded-lg flex items-center justify-center mb-4">
                <DocumentChartBarIcon className="h-6 w-6 text-blue-700" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">Daily Operations Report</h3>
              <ul className="space-y-2 text-gray-600">
                <li className="flex items-start">
                  <span className="text-green-500 mr-2">•</span>
                  <span>24-hour performance summary</span>
                </li>
                <li className="flex items-start">
                  <span className="text-green-500 mr-2">•</span>
                  <span>Efficiency metrics analysis</span>
                </li>
                <li className="flex items-start">
                  <span className="text-green-500 mr-2">•</span>
                  <span>Resource consumption patterns</span>
                </li>
              </ul>
            </div>

            <div className="bg-white rounded-xl shadow-lg p-6 transform hover:-translate-y-2 transition duration-300">
              <div className="bg-purple-100 w-12 h-12 rounded-lg flex items-center justify-center mb-4">
                <DocumentChartBarIcon className="h-6 w-6 text-purple-700" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">Maintenance Advisory</h3>
              <ul className="space-y-2 text-gray-600">
                <li className="flex items-start">
                  <span className="text-green-500 mr-2">•</span>
                  <span>Predictive maintenance schedule</span>
                </li>
                <li className="flex items-start">
                  <span className="text-green-500 mr-2">•</span>
                  <span>Component health assessments</span>
                </li>
                <li className="flex items-start">
                  <span className="text-green-500 mr-2">•</span>
                  <span>Vulnerability analysis</span>
                </li>
              </ul>
            </div>

            <div className="bg-white rounded-xl shadow-lg p-6 transform hover:-translate-y-2 transition duration-300">
              <div className="bg-teal-100 w-12 h-12 rounded-lg flex items-center justify-center mb-4">
                <DocumentChartBarIcon className="h-6 w-6 text-teal-700" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">Quarterly Performance Review</h3>
              <ul className="space-y-2 text-gray-600">
                <li className="flex items-start">
                  <span className="text-green-500 mr-2">•</span>
                  <span>Long-term trend analysis</span>
                </li>
                <li className="flex items-start">
                  <span className="text-green-500 mr-2">•</span>
                  <span>Operational efficiency benchmarks</span>
                </li>
                <li className="flex items-start">
                  <span className="text-green-500 mr-2">•</span>
                  <span>Optimization roadmap</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>

      {/* CTA Section */}
      <div className="bg-gradient-to-r from-blue-800 to-indigo-900">
        <div className="max-w-7xl mx-auto py-16 px-4 sm:py-24 sm:px-6 lg:px-8 lg:flex lg:justify-between">
          <div>
            <h2 className="text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
              <span className="block">Ready to Transform Your Plant Operations?</span>
              <span className="block text-blue-200 mt-2">Request a Custom Monitoring Proposal</span>
            </h2>
            <p className="mt-4 max-w-3xl text-lg text-blue-100">
              Our engineering team will design a monitoring solution tailored to your facility's specific requirements
            </p>
          </div>
          <div className="mt-8 flex lg:mt-0 lg:flex-shrink-0">
            <div className="inline-flex rounded-md shadow">
              <Link
        to="/contact"
        className="inline-flex items-center justify-center px-5 py-3 border border-transparent text-base font-medium rounded-md text-blue-800 bg-white hover:bg-blue-50"
      >
        Schedule Consultation
      </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default RemoteMonitoringPage;