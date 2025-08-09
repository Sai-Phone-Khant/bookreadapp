import { Button } from './ui/button';
import { Card } from './ui/card';

interface FilterSidebarProps {
  ageGroups: string[];
  selectedAgeGroup: string;
  onSelectAgeGroup: (ageGroup: string) => void;
}

export function FilterSidebar({ ageGroups, selectedAgeGroup, onSelectAgeGroup }: FilterSidebarProps) {
  return (
    <Card className="w-64 p-6 h-fit bg-white rounded-xl shadow-sm border border-gray-200">
      <h3 className="text-lg font-semibold text-gray-800 mb-4">Age Groups</h3>
      
      <div className="space-y-2">
        <Button
          onClick={() => onSelectAgeGroup('')}
          variant={!selectedAgeGroup ? 'default' : 'outline'}
          className={`w-full justify-start rounded-lg ${
            !selectedAgeGroup 
              ? 'bg-teal-500 hover:bg-teal-600 text-white' 
              : 'border-gray-300 text-gray-700 hover:bg-gray-50'
          }`}
        >
          All Ages
        </Button>
        
        {ageGroups.map((ageGroup) => (
          <Button
            key={ageGroup}
            onClick={() => onSelectAgeGroup(ageGroup)}
            variant={selectedAgeGroup === ageGroup ? 'default' : 'outline'}
            className={`w-full justify-start rounded-lg ${
              selectedAgeGroup === ageGroup 
                ? 'bg-teal-500 hover:bg-teal-600 text-white' 
                : 'border-gray-300 text-gray-700 hover:bg-gray-50'
            }`}
          >
            Ages {ageGroup}
          </Button>
        ))}
      </div>
    </Card>
  );
}