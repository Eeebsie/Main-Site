import React, { useState } from "react";
import { base44 } from "@/api/base44Client";
import { useQuery } from "@tanstack/react-query";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { X, Save } from "lucide-react";

export default function BuildForm({ onSubmit, onCancel, isSubmitting }) {
  const [formData, setFormData] = useState({
    build_name: "",
    class_name: "",
    description: "",
    playstyle: "Balanced",
    difficulty_rating: 3,
    attribute_points: {
      strength: 0,
      dexterity: 0,
      intelligence: 0,
      wisdom: 0,
      vitality: 0,
    },
    recommended_abilities: [],
  });

  const [abilityInput, setAbilityInput] = useState("");

  const { data: classes } = useQuery({
    queryKey: ['classes'],
    queryFn: () => base44.entities.CharacterClass.list(),
    initialData: [],
  });

  const handleAttributeChange = (attr, value) => {
    setFormData(prev => ({
      ...prev,
      attribute_points: {
        ...prev.attribute_points,
        [attr]: parseInt(value) || 0,
      }
    }));
  };

  const addAbility = () => {
    if (abilityInput.trim()) {
      setFormData(prev => ({
        ...prev,
        recommended_abilities: [...prev.recommended_abilities, abilityInput.trim()]
      }));
      setAbilityInput("");
    }
  };

  const removeAbility = (index) => {
    setFormData(prev => ({
      ...prev,
      recommended_abilities: prev.recommended_abilities.filter((_, i) => i !== index)
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit(formData);
  };

  return (
    <Card className="bg-[#1A1625] border-purple-500/30 p-6 mb-8">
      <div className="flex justify-between items-center mb-6">
        <h3 className="text-2xl font-bold text-purple-300">Create New Build</h3>
        <Button variant="ghost" size="icon" onClick={onCancel}>
          <X className="w-5 h-5" />
        </Button>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-2">
            <Label htmlFor="build_name">Build Name</Label>
            <Input
              id="build_name"
              value={formData.build_name}
              onChange={(e) => setFormData(prev => ({ ...prev, build_name: e.target.value }))}
              placeholder="e.g., Shadow Assassin"
              className="bg-[#0A0612] border-purple-500/30 text-gray-200"
              required
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="class_name">Character Class</Label>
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

        <div className="space-y-2">
          <Label htmlFor="description">Description</Label>
          <Textarea
            id="description"
            value={formData.description}
            onChange={(e) => setFormData(prev => ({ ...prev, description: e.target.value }))}
            placeholder="Describe your build strategy..."
            className="bg-[#0A0612] border-purple-500/30 text-gray-200 min-h-24"
            required
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-2">
            <Label htmlFor="playstyle">Playstyle</Label>
            <Select
              value={formData.playstyle}
              onValueChange={(value) => setFormData(prev => ({ ...prev, playstyle: value }))}
            >
              <SelectTrigger className="bg-[#0A0612] border-purple-500/30 text-gray-200">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="Aggressive">Aggressive</SelectItem>
                <SelectItem value="Defensive">Defensive</SelectItem>
                <SelectItem value="Balanced">Balanced</SelectItem>
                <SelectItem value="Support">Support</SelectItem>
                <SelectItem value="Glass Cannon">Glass Cannon</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <Label htmlFor="difficulty_rating">Difficulty (1-5)</Label>
            <Input
              id="difficulty_rating"
              type="number"
              min="1"
              max="5"
              value={formData.difficulty_rating}
              onChange={(e) => setFormData(prev => ({ ...prev, difficulty_rating: parseInt(e.target.value) }))}
              className="bg-[#0A0612] border-purple-500/30 text-gray-200"
            />
          </div>
        </div>

        <div className="space-y-3">
          <Label>Attribute Points</Label>
          <div className="grid grid-cols-5 gap-3">
            {Object.keys(formData.attribute_points).map((attr) => (
              <div key={attr} className="space-y-1">
                <Label htmlFor={attr} className="text-xs capitalize">{attr}</Label>
                <Input
                  id={attr}
                  type="number"
                  min="0"
                  value={formData.attribute_points[attr]}
                  onChange={(e) => handleAttributeChange(attr, e.target.value)}
                  className="bg-[#0A0612] border-purple-500/30 text-gray-200"
                />
              </div>
            ))}
          </div>
        </div>

        <div className="space-y-3">
          <Label>Recommended Abilities</Label>
          <div className="flex gap-2">
            <Input
              value={abilityInput}
              onChange={(e) => setAbilityInput(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && (e.preventDefault(), addAbility())}
              placeholder="Add ability..."
              className="bg-[#0A0612] border-purple-500/30 text-gray-200"
            />
            <Button type="button" onClick={addAbility} variant="outline">
              Add
            </Button>
          </div>
          <div className="flex flex-wrap gap-2">
            {formData.recommended_abilities.map((ability, index) => (
              <div key={index} className="bg-purple-500/10 border border-purple-500/30 rounded-lg px-3 py-1 flex items-center gap-2">
                <span className="text-sm text-gray-300">{ability}</span>
                <button
                  type="button"
                  onClick={() => removeAbility(index)}
                  className="text-gray-400 hover:text-red-400"
                >
                  <X className="w-3 h-3" />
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
            {isSubmitting ? 'Creating...' : 'Create Build'}
          </Button>
        </div>
      </form>
    </Card>
  );
}