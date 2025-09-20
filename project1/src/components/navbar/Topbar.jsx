import { useState } from "react";
import { Phone, ChevronDown } from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Button } from "@/components/ui/button";

const Topbar = () => {
  const [selectedCurrency, setSelectedCurrency] = useState("USD");
  const [selectedLanguage, setSelectedLanguage] = useState("en");

  // Currency options
  const currencyOptions = {
    USD: { symbol: "$", name: "USD" },
    EUR: { symbol: "€", name: "EUR" },
    GBP: { symbol: "£", name: "GBP" },
    JPY: { symbol: "¥", name: "JPY" },
    INR: { symbol: "₹", name: "INR" },
  };

  // Language options
  const languageOptions = {
    en: { name: "English", flag: "🇺🇸" },
    es: { name: "Spanish", flag: "🇪🇸" },
    fr: { name: "French", flag: "🇫🇷" },
    de: { name: "German", flag: "🇩🇪" },
    ja: { name: "Japanese", flag: "🇯🇵" },
  };

  return (
    <div className="bg-gradient-to-r from-green-700 to-emerald-600 text-white font-poppins text-sm">
      <div className="container p-3 mx-auto flex justify-between items-center h-10">
        <div className="flex items-center space-x-2">
          <Phone className="w-4 h-4" />
          <span>+1 234 567 890</span>
        </div>

        <div className="flex items-center space-x-4">
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" className="h-7 px-2 text-white hover:text-white 
                                               hover:bg-emerald-800 data-[state=open]:bg-emerald-800">
                {selectedCurrency} {currencyOptions[selectedCurrency].symbol} 
                <ChevronDown className="ml-1 h-3 w-3" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="w-40">
              {Object.entries(currencyOptions).map(([key, currency]) => (
                <DropdownMenuItem
                  key={key}
                  className="flex items-center gap-2 cursor-pointer font-poppins"
                  onClick={() => setSelectedCurrency(key)}
                >
                  <span>{currency.symbol}</span>
                  <span>{currency.name}</span>
                </DropdownMenuItem>
              ))}
            </DropdownMenuContent>
          </DropdownMenu>

          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" className="h-7 px-2 text-white hover:text-white 
                                               hover:bg-emerald-800 data-[state=open]:bg-emerald-800">
                <span className="mr-1 text-lg">{languageOptions[selectedLanguage].flag}</span> {languageOptions[selectedLanguage].name}
                <ChevronDown className="ml-1 h-3 w-3" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="w-40">
              {Object.entries(languageOptions).map(([key, language]) => (
                <DropdownMenuItem
                  key={key}
                  className="flex items-center gap-2 cursor-pointer font-poppins"
                  onClick={() => setSelectedLanguage(key)}
                >
                  <span className="text-lg">{language.flag}</span>
                  <span>{language.name}</span>
                </DropdownMenuItem>
              ))}
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </div>
    </div>
  );
};

export default Topbar;