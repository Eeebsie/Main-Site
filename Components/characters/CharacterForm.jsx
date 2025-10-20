import React, { useState } from "react";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { X, Save, Plus, Trash2 } from "lucide-react";

export default function CharacterForm({ character, classes, onSubmit, onCancel, isSubmitting }) {
  const [formData, setFormData] = useState(character || {
    character_name: "",
    class_name: "",
    level: 1,
    backstory: "",
    current_attributes: {
      strength: 10,
      dexterity: 10,
      intelligence: 10,
      wisdom: 10,
      vitality: 10,
    },
    equipment: [],
    avatar_url: "",
  });

  const [equipmentInput, setEquipmentInput] = useState("");

  const handleAttributeChange = (attr, value) => {
    setFormData(prev => ({
      ...prev,
      current_attributes: {
        ...prev.current_attributes,
        [attr]: parseInt(value) || 0,
      }
    }));
  };

  const addEquipment = () => {
    if (equipmentInput.trim()) {
      setFormData(prev => ({
        ...prev,
        equipment: [...(prev.equipment || []), equipmentInput.trim()]
      }));
      setEquipmentInput("");
    }
  };

  const removeEquipment = (index) => {
    setFormData(prev => ({
      ...prev,
      equipment: prev.equipment.filter((_, i) => i !== index)
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit(formData);
  };

  return (
    <Card className="bg-[#1A1625] border-purple-500/30 p-6 mb-8">
      <div className="flex justify-between items-center mb-6">
        <h3 className="text-2xl font-bold text-purple-300">
          {character ? 'Edit Character' : 'Create New Character'}
        </h3>
        <Button variant="ghost" size="icon" onClick={onCancel}>
          <X className="w-5 h-5" />
        </Button>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-2">
            <Label htmlFor="character_name">Character Name</Label>
            <Input
              id="character_name"
              value={formData.character_name}
              onChange={(e) => setFormData(prev => ({ ...prev, character_name: e.target.value }))}
              placeholder="e.g., Kael Shadowblade"
              className="bg-[#0A0612] border-purple-500/30 text-gray-200"
              required
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="class_name">Class</Label>
            <Select
              value={formData.class_name}
              onValueChange={(value) => setFormData(prev => ({ ...prev, class_name: value }))}
            >
              <SelectTrigger className="bg-[#0A0612] border-purple-500/30 text-gray-200">
                <SelectValue placeholder="Select class" />
              </SelectTrigger>
              <SelectContent>
                {classes.map((cls) => (
                  <SelectItem key={cls.id} value={cls.name}>
                    {cls.name}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-2">
            <Label htmlFor="level">Level</Label>
            <Input
              id="level"
              type="number"
              min="1"
              value={formData.level}
              onChange={(e) => setFormData(prev => ({ ...prev, level: parseInt(e.target.value) }))}
              className="bg-[#0A0612] border-purple-500/30 text-gray-200"
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="avatar_url">Avatar URL (optional)</Label>
            <Input
              id="avatar_url"
              value={formData.avatar_url}
              onChange={(e) => setFormData(prev => ({ ...prev, avatar_url: e.target.value }))}
              placeholder="https://..."
              className="bg-[#0A0612] border-purple-500/30 text-gray-200"
            />
          </div>
        </div>

        <div className="space-y-2">
          <Label htmlFor="backstory">Backstory</Label>
          <Textarea
            id="backstory"
            value={formData.backstory}
            onChange={(e) => setFormData(prev => ({ ...prev, backstory: e.target.value }))}
            placeholder="Tell your character's story..."
            className="bg-[#0A0612] border-purple-500/30 text-gray-200 min-h-24"
          />
        </div>

        <div className="space-y-3">
          <Label>Attributes</Label>
          <div className="grid grid-cols-5 gap-3">
            {Object.keys(formData.current_attributes).map((attr) => (
              <div key={attr} className="space-y-1">
                <Label htmlFor={attr} className="text-xs capitalize">{attr}</Label>
                <Input
                  id={attr}
                  type="number"
                  min="0"
                  value={formData.current_attributes[attr]}
                  onChange={(e) => handleAttributeChange(attr, e.target.value)}
                  className="bg-[#0A0612] border-purple-500/30 text-gray-200"
                />
              </div>
            ))}
          </div>
        </div>
        
        <div className="space-y-3">
          <Label>Equipment</Label>
          <div className="flex gap-2">
            <Input
              value={equipmentInput}
              onChange={(e) => setEquipmentInput(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && (e.preventDefault(), addEquipment())}
              placeholder="Add equipment..."
              className="bg-[#0A0612] border-purple-500/30 text-gray-200"
            />
            <Button type="button" onClick={addEquipment} variant="outline">
              <Plus className="w-4 h-4" />
            </Button>
          </div>
          <div className="flex flex-wrap gap-2">
            {formData.equipment?.map((item, index) => (
              <div key={index} className="bg-purple-500/10 border border-purple-500/30 rounded-lg px-3 py-1 flex items-center gap-2">
                <span className="text-sm text-gray-300">{item}</span>
                <button
                  type="button"
                  onClick={() => removeEquipment(index)}
                  className="text-gray-400 hover:text-red-400"
                >
                  <Trash2 className="w-3 h-3" />
                </button>
              </div>
            ))}
          </div>
        </div>

        <div className="flex justify-end gap-3 pt-4">
          <Button type="button" variant="outline" onClick={onCancel}>
            Cancel
          </Button>
          <Button
            type="submit"
            disabled={isSubmitting}
            className="bg-gradient-to-r from-purple-600 to-purple-500 hover:from-purple-500 hover:to-purple-600 text-white"
          >
            <Save className="w-4 h-4 mr-2" />
            {isSubmitting ? 'Saving...' : character ? 'Update' : 'Create'}
          </Button>
        </div>
      </form>
    </Card>
  );
}