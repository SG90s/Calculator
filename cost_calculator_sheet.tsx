import React, { useState } from 'react';
import { Calculator, TrendingUp, Users, DollarSign } from 'lucide-react';

const CURRENCIES = {
  USD: { symbol: '$', name: 'US Dollar', flag: '🇺🇸' },
  EUR: { symbol: '€', name: 'Euro', flag: '🇪🇺' },
  INR: { symbol: '₹', name: 'Indian Rupee', flag: '🇮🇳' }
};

export default function CostCalculator() {
  const [currency, setCurrency] = useState('USD');
  
  // Company Parameters
  const [totalEmployees, setTotalEmployees] = useState(1000);
  const [billableEngineers, setBillableEngineers] = useState(400);
  const [billableDaysPerYear, setBillableDaysPerYear] = useState(220);
  
  // Direct Costs - Default USD values
  const defaultValues = {
    USD: {
      engineerAnnualSalary: 72800,
      healthInsurance: 12000,
      workersComp: 2400,
      trainingCerts: 3600,
      laptop: 2000,
      softwareLicenses: 8000,
      deviceInsurance: 600,
      toolsEquipment: 3000,
      uniformsSafety: 800,
      travelFlight: 400,
      hotelPerNight: 150,
      perDiem: 75,
      groundTransport: 100,
      officeRent: 3000000,
      utilities: 500000,
      supportStaffSalaries: 18000000,
      managementSalaries: 12000000,
      hrFinanceLegal: 5000000,
      insurance: 2500000,
      marketingSales: 4000000
    },
    EUR: {
      engineerAnnualSalary: 68000,
      healthInsurance: 8000,
      workersComp: 2000,
      trainingCerts: 3200,
      laptop: 1850,
      softwareLicenses: 7400,
      deviceInsurance: 550,
      toolsEquipment: 2800,
      uniformsSafety: 750,
      travelFlight: 370,
      hotelPerNight: 140,
      perDiem: 70,
      groundTransport: 90,
      officeRent: 2800000,
      utilities: 460000,
      supportStaffSalaries: 16800000,
      managementSalaries: 11200000,
      hrFinanceLegal: 4650000,
      insurance: 2300000,
      marketingSales: 3700000
    },
    INR: {
      engineerAnnualSalary: 6000000,
      healthInsurance: 150000,
      workersComp: 80000,
      trainingCerts: 250000,
      laptop: 165000,
      softwareLicenses: 660000,
      deviceInsurance: 50000,
      toolsEquipment: 250000,
      uniformsSafety: 65000,
      travelFlight: 15000,
      hotelPerNight: 5000,
      perDiem: 2500,
      groundTransport: 3000,
      officeRent: 150000000,
      utilities: 25000000,
      supportStaffSalaries: 900000000,
      managementSalaries: 600000000,
      hrFinanceLegal: 250000000,
      insurance: 125000000,
      marketingSales: 200000000
    }
  };

  const [engineerAnnualSalary, setEngineerAnnualSalary] = useState(defaultValues[currency].engineerAnnualSalary);
  const [healthInsurance, setHealthInsurance] = useState(defaultValues[currency].healthInsurance);
  const [workersComp, setWorkersComp] = useState(defaultValues[currency].workersComp);
  const [trainingCerts, setTrainingCerts] = useState(defaultValues[currency].trainingCerts);
  const [laptop, setLaptop] = useState(defaultValues[currency].laptop);
  const [softwareLicenses, setSoftwareLicenses] = useState(defaultValues[currency].softwareLicenses);
  const [deviceInsurance, setDeviceInsurance] = useState(defaultValues[currency].deviceInsurance);
  const [toolsEquipment, setToolsEquipment] = useState(defaultValues[currency].toolsEquipment);
  const [uniformsSafety, setUniformsSafety] = useState(defaultValues[currency].uniformsSafety);
  const [travelFlight, setTravelFlight] = useState(defaultValues[currency].travelFlight);
  const [hotelNights, setHotelNights] = useState(2);
  const [hotelPerNight, setHotelPerNight] = useState(defaultValues[currency].hotelPerNight);
  const [perDiem, setPerDiem] = useState(defaultValues[currency].perDiem);
  const [groundTransport, setGroundTransport] = useState(defaultValues[currency].groundTransport);
  const [officeRent, setOfficeRent] = useState(defaultValues[currency].officeRent);
  const [utilities, setUtilities] = useState(defaultValues[currency].utilities);
  const [supportStaffSalaries, setSupportStaffSalaries] = useState(defaultValues[currency].supportStaffSalaries);
  const [managementSalaries, setManagementSalaries] = useState(defaultValues[currency].managementSalaries);
  const [hrFinanceLegal, setHrFinanceLegal] = useState(defaultValues[currency].hrFinanceLegal);
  const [insurance, setInsurance] = useState(defaultValues[currency].insurance);
  const [marketingSales, setMarketingSales] = useState(defaultValues[currency].marketingSales);
  const [desiredMargin, setDesiredMargin] = useState(25);
  
  // Handle currency change
  const handleCurrencyChange = (newCurrency) => {
    setCurrency(newCurrency);
    const values = defaultValues[newCurrency];
    setEngineerAnnualSalary(values.engineerAnnualSalary);
    setHealthInsurance(values.healthInsurance);
    setWorkersComp(values.workersComp);
    setTrainingCerts(values.trainingCerts);
    setLaptop(values.laptop);
    setSoftwareLicenses(values.softwareLicenses);
    setDeviceInsurance(values.deviceInsurance);
    setToolsEquipment(values.toolsEquipment);
    setUniformsSafety(values.uniformsSafety);
    setTravelFlight(values.travelFlight);
    setHotelPerNight(values.hotelPerNight);
    setPerDiem(values.perDiem);
    setGroundTransport(values.groundTransport);
    setOfficeRent(values.officeRent);
    setUtilities(values.utilities);
    setSupportStaffSalaries(values.supportStaffSalaries);
    setManagementSalaries(values.managementSalaries);
    setHrFinanceLegal(values.hrFinanceLegal);
    setInsurance(values.insurance);
    setMarketingSales(values.marketingSales);
  };
  
  // Calculations
  const totalAnnualOverhead = officeRent + utilities + supportStaffSalaries + managementSalaries + hrFinanceLegal + insurance + marketingSales;
  const totalBillableDays = billableEngineers * billableDaysPerYear;
  const overheadPerDay = totalAnnualOverhead / totalBillableDays;
  
  const directCostPerYear = engineerAnnualSalary + healthInsurance + workersComp + trainingCerts;
  const equipmentCostPerYear = laptop + softwareLicenses + deviceInsurance + toolsEquipment + uniformsSafety;
  const totalEngineerAnnualCost = directCostPerYear + equipmentCostPerYear;
  const engineerCostPerDay = totalEngineerAnnualCost / billableDaysPerYear;
  
  const visitSpecificCosts = travelFlight + (hotelNights * hotelPerNight) + (perDiem * (hotelNights + 1)) + groundTransport;
  
  const baseCostPerDay = engineerCostPerDay + overheadPerDay + visitSpecificCosts;
  const marginAmount = baseCostPerDay * (desiredMargin / 100);
  const finalRate = baseCostPerDay + marginAmount;
  
  const breakEvenRate = baseCostPerDay;
  
  const currencySymbol = CURRENCIES[currency].symbol;
  
  const formatCurrency = (amount) => {
    return `${currencySymbol}${amount.toFixed(0).replace(/\B(?=(\d{3})+(?!\d))/g, ',')}`;
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 p-6">
      <div className="max-w-7xl mx-auto">
        {/* Sticky Header with Profile */}
        <div className="sticky top-0 z-50 bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-xl shadow-2xl p-4 mb-6">
          <div className="flex items-center justify-between flex-wrap gap-4">
            <div className="flex items-center gap-4">
              <div className="bg-white p-2 rounded-lg">
                <Calculator className="w-6 h-6 text-blue-600" />
              </div>
              <div>
                <p className="text-sm font-medium opacity-90">Created by</p>
                <p className="text-lg font-bold">Sudeep Ghosh</p>
                <p className="text-xs opacity-80">Automation & Robotics Expert</p>
              </div>
            </div>
            
            <a 
              href="https://www.linkedin.com/in/sudeep-ghosh-45709068/" 
              target="_blank" 
              rel="noopener noreferrer"
              className="flex items-center gap-2 bg-white text-blue-600 px-5 py-2.5 rounded-lg font-semibold hover:bg-blue-50 transition-all shadow-lg hover:shadow-xl hover:scale-105"
            >
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/>
              </svg>
              Connect on LinkedIn
            </a>
          </div>
        </div>

        <div className="bg-white rounded-2xl shadow-xl p-8 mb-6">
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center gap-3">
              <Calculator className="w-8 h-8 text-blue-600" />
              <h1 className="text-3xl font-bold text-slate-800">Engineer Site Visit Cost Calculator</h1>
            </div>
            
            {/* Currency Selector */}
            <div className="flex gap-2">
              {Object.entries(CURRENCIES).map(([code, { flag, name }]) => (
                <button
                  key={code}
                  onClick={() => handleCurrencyChange(code)}
                  className={`px-4 py-2 rounded-lg font-semibold transition-all ${
                    currency === code
                      ? 'bg-blue-600 text-white shadow-lg scale-105'
                      : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                  }`}
                  title={name}
                >
                  <span className="text-xl mr-2">{flag}</span>
                  {code}
                </button>
              ))}
            </div>
          </div>
          
          <p className="text-slate-600 mb-2">Calculate the true cost of engineer site visits with comprehensive overhead allocation</p>
          <p className="text-sm text-blue-600 font-medium mb-6">Currently viewing in: {CURRENCIES[currency].name} ({currencySymbol})</p>
          
          {/* Results Dashboard */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
            <div className="bg-gradient-to-br from-red-50 to-red-100 p-6 rounded-xl border border-red-200">
              <div className="flex items-center gap-2 mb-2">
                <DollarSign className="w-5 h-5 text-red-600" />
                <p className="text-sm font-medium text-red-800">Break-Even Rate</p>
              </div>
              <p className="text-3xl font-bold text-red-900">{formatCurrency(breakEvenRate)}</p>
              <p className="text-xs text-red-700 mt-1">per day (no profit)</p>
            </div>
            
            <div className="bg-gradient-to-br from-green-50 to-green-100 p-6 rounded-xl border border-green-200">
              <div className="flex items-center gap-2 mb-2">
                <TrendingUp className="w-5 h-5 text-green-600" />
                <p className="text-sm font-medium text-green-800">Final Rate</p>
              </div>
              <p className="text-3xl font-bold text-green-900">{formatCurrency(finalRate)}</p>
              <p className="text-xs text-green-700 mt-1">with {desiredMargin}% margin</p>
            </div>
            
            <div className="bg-gradient-to-br from-blue-50 to-blue-100 p-6 rounded-xl border border-blue-200">
              <div className="flex items-center gap-2 mb-2">
                <Users className="w-5 h-5 text-blue-600" />
                <p className="text-sm font-medium text-blue-800">Overhead/Day</p>
              </div>
              <p className="text-3xl font-bold text-blue-900">{formatCurrency(overheadPerDay)}</p>
              <p className="text-xs text-blue-700 mt-1">allocated per visit</p>
            </div>
            
            <div className="bg-gradient-to-br from-purple-50 to-purple-100 p-6 rounded-xl border border-purple-200">
              <div className="flex items-center gap-2 mb-2">
                <Calculator className="w-5 h-5 text-purple-600" />
                <p className="text-sm font-medium text-purple-800">Profit/Day</p>
              </div>
              <p className="text-3xl font-bold text-purple-900">{formatCurrency(marginAmount)}</p>
              <p className="text-xs text-purple-700 mt-1">actual margin earned</p>
            </div>
          </div>

          {/* Detailed Breakdown */}
          <div className="bg-slate-50 p-6 rounded-xl mb-8">
            <h3 className="text-lg font-semibold text-slate-800 mb-4">Cost Breakdown Per Day</h3>
            <div className="space-y-2">
              <div className="flex justify-between items-center">
                <span className="text-slate-600">Engineer Direct Cost (salary, benefits, equipment)</span>
                <span className="font-semibold text-slate-800">{formatCurrency(engineerCostPerDay)}</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-slate-600">Company Overhead Allocation</span>
                <span className="font-semibold text-slate-800">{formatCurrency(overheadPerDay)}</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-slate-600">Visit-Specific Costs (travel, hotel, per diem)</span>
                <span className="font-semibold text-slate-800">{formatCurrency(visitSpecificCosts)}</span>
              </div>
              <div className="border-t border-slate-300 pt-2 mt-2 flex justify-between items-center">
                <span className="font-semibold text-slate-700">Base Cost (Break-Even)</span>
                <span className="font-bold text-slate-900">{formatCurrency(baseCostPerDay)}</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-green-600">+ Margin ({desiredMargin}%)</span>
                <span className="font-semibold text-green-700">{formatCurrency(marginAmount)}</span>
              </div>
              <div className="border-t-2 border-slate-400 pt-2 mt-2 flex justify-between items-center">
                <span className="font-bold text-slate-800 text-lg">Final Billing Rate</span>
                <span className="font-bold text-green-600 text-2xl">{formatCurrency(finalRate)}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Input Sections */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          
          {/* Company Parameters */}
          <div className="bg-white rounded-xl shadow-lg p-6">
            <h2 className="text-xl font-bold text-slate-800 mb-4 border-b pb-2">Company Parameters</h2>
            <div className="space-y-4">
              <InputField label="Total Employees" value={totalEmployees} onChange={setTotalEmployees} />
              <InputField label="Billable Engineers" value={billableEngineers} onChange={setBillableEngineers} />
              <InputField label="Billable Days per Year" value={billableDaysPerYear} onChange={setBillableDaysPerYear} />
              <div className="bg-blue-50 p-3 rounded-lg mt-4">
                <p className="text-sm text-blue-800"><strong>Total Billable Days:</strong> {totalBillableDays.toLocaleString()}</p>
              </div>
            </div>
          </div>

          {/* Direct Employee Costs */}
          <div className="bg-white rounded-xl shadow-lg p-6">
            <h2 className="text-xl font-bold text-slate-800 mb-4 border-b pb-2">Direct Employee Costs (Annual)</h2>
            <div className="space-y-4">
              <InputField label="Engineer Annual Salary" value={engineerAnnualSalary} onChange={setEngineerAnnualSalary} prefix={currencySymbol} />
              <InputField label="Health Insurance" value={healthInsurance} onChange={setHealthInsurance} prefix={currencySymbol} />
              <InputField label="Workers Compensation" value={workersComp} onChange={setWorkersComp} prefix={currencySymbol} />
              <InputField label="Training & Certifications" value={trainingCerts} onChange={setTrainingCerts} prefix={currencySymbol} />
              <div className="bg-green-50 p-3 rounded-lg mt-4">
                <p className="text-sm text-green-800"><strong>Total Direct Cost:</strong> {formatCurrency(directCostPerYear)}/year</p>
              </div>
            </div>
          </div>

          {/* Equipment Costs */}
          <div className="bg-white rounded-xl shadow-lg p-6">
            <h2 className="text-xl font-bold text-slate-800 mb-4 border-b pb-2">Equipment & Tools (Annual)</h2>
            <div className="space-y-4">
              <InputField label="Laptop (amortized)" value={laptop} onChange={setLaptop} prefix={currencySymbol} />
              <InputField label="Software Licenses (AutoCAD, PLC, etc)" value={softwareLicenses} onChange={setSoftwareLicenses} prefix={currencySymbol} />
              <InputField label="Device Insurance" value={deviceInsurance} onChange={setDeviceInsurance} prefix={currencySymbol} />
              <InputField label="Tools & Equipment" value={toolsEquipment} onChange={setToolsEquipment} prefix={currencySymbol} />
              <InputField label="Uniforms & Safety Gear" value={uniformsSafety} onChange={setUniformsSafety} prefix={currencySymbol} />
              <div className="bg-purple-50 p-3 rounded-lg mt-4">
                <p className="text-sm text-purple-800"><strong>Total Equipment:</strong> {formatCurrency(equipmentCostPerYear)}/year</p>
              </div>
            </div>
          </div>

          {/* Per Visit Costs */}
          <div className="bg-white rounded-xl shadow-lg p-6">
            <h2 className="text-xl font-bold text-slate-800 mb-4 border-b pb-2">Per Visit Costs</h2>
            <div className="space-y-4">
              <InputField label="Flight/Travel" value={travelFlight} onChange={setTravelFlight} prefix={currencySymbol} />
              <InputField label="Hotel Nights" value={hotelNights} onChange={setHotelNights} />
              <InputField label="Hotel Rate per Night" value={hotelPerNight} onChange={setHotelPerNight} prefix={currencySymbol} />
              <InputField label="Per Diem (daily)" value={perDiem} onChange={setPerDiem} prefix={currencySymbol} />
              <InputField label="Ground Transport" value={groundTransport} onChange={setGroundTransport} prefix={currencySymbol} />
              <div className="bg-orange-50 p-3 rounded-lg mt-4">
                <p className="text-sm text-orange-800"><strong>Total Visit Cost:</strong> {formatCurrency(visitSpecificCosts)}/visit</p>
              </div>
            </div>
          </div>

          {/* Company Overhead */}
          <div className="bg-white rounded-xl shadow-lg p-6 lg:col-span-2">
            <h2 className="text-xl font-bold text-slate-800 mb-4 border-b pb-2">Company Overhead (Annual)</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <InputField label="Office Rent" value={officeRent} onChange={setOfficeRent} prefix={currencySymbol} />
              <InputField label="Utilities (electric, water, internet)" value={utilities} onChange={setUtilities} prefix={currencySymbol} />
              <InputField label="Support Staff Salaries (stores, dispatch, spares)" value={supportStaffSalaries} onChange={setSupportStaffSalaries} prefix={currencySymbol} />
              <InputField label="Management Salaries (GM, CXO, directors)" value={managementSalaries} onChange={setManagementSalaries} prefix={currencySymbol} />
              <InputField label="HR, Finance, Legal" value={hrFinanceLegal} onChange={setHrFinanceLegal} prefix={currencySymbol} />
              <InputField label="Insurance & Compliance" value={insurance} onChange={setInsurance} prefix={currencySymbol} />
              <InputField label="Marketing & Sales" value={marketingSales} onChange={setMarketingSales} prefix={currencySymbol} />
            </div>
            <div className="bg-red-50 p-4 rounded-lg mt-4">
              <p className="text-sm text-red-800"><strong>Total Annual Overhead:</strong> {formatCurrency(totalAnnualOverhead)}</p>
              <p className="text-xs text-red-600 mt-1">This gets distributed across all billable days</p>
            </div>
          </div>

          {/* Margin Settings */}
          <div className="bg-white rounded-xl shadow-lg p-6 lg:col-span-2">
            <h2 className="text-xl font-bold text-slate-800 mb-4 border-b pb-2">Pricing Strategy</h2>
            <div className="max-w-md">
              <InputField label="Desired Margin (%)" value={desiredMargin} onChange={setDesiredMargin} suffix="%" />
              <div className="bg-yellow-50 p-4 rounded-lg mt-4">
                <p className="text-sm text-yellow-800 mb-2"><strong>💡 Pricing Guidance:</strong></p>
                <ul className="text-xs text-yellow-700 space-y-1">
                  <li>• 20-25%: Competitive market, high volume</li>
                  <li>• 25-35%: Standard industry margin</li>
                  <li>• 35-50%: Specialized expertise, low competition</li>
                  <li>• Include buffer for customer negotiations (typically 5-10%)</li>
                </ul>
              </div>
            </div>
          </div>

        </div>

        {/* Footer */}
        <div className="mt-8 bg-gradient-to-r from-blue-50 to-indigo-50 rounded-xl p-6 border border-blue-200">
          <div className="text-center">
            <p className="text-slate-600 text-sm mb-3">Adjust any parameter above to see real-time cost calculations</p>
            <p className="text-slate-500 text-xs mb-4">Switch between currencies to see regional cost structures • All values update automatically</p>
            
            <div className="border-t border-blue-200 pt-4 mt-4">
              <p className="text-slate-700 font-semibold mb-2">💼 Created by Sudeep Ghosh</p>
              <p className="text-slate-600 text-sm mb-3">Automation & Robotics Expert | Helping leaders build profitable, sustainable businesses</p>
              <a 
                href="https://www.linkedin.com/in/sudeep-ghosh-45709068/" 
                target="_blank" 
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-blue-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-blue-700 transition-all shadow-md hover:shadow-lg"
              >
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/>
                </svg>
                Connect on LinkedIn
              </a>
              <p className="text-slate-500 text-xs mt-3">Found this useful? Let's connect and discuss automation profitability strategies</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function InputField({ label, value, onChange, prefix = '', suffix = '' }) {
  return (
    <div>
      <label className="block text-sm font-medium text-slate-700 mb-2">{label}</label>
      <div className="relative">
        {prefix && <span className="absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-500">{prefix}</span>}
        <input
          type="number"
          value={value}
          onChange={(e) => onChange(Number(e.target.value))}
          className={`w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 ${prefix ? 'pl-8' : ''} ${suffix ? 'pr-10' : ''}`}
        />
        {suffix && <span className="absolute right-3 top-1/2 transform -translate-y-1/2 text-slate-500">{suffix}</span>}
      </div>
    </div>
  );
}