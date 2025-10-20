import React, { useState } from "react";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { X, Save } from "lucide-react";

export default function LoreForm({ entry, onSubmit, onCancel, isSubmitting }) {
  const [formData, setFormData] = useState(entry || {
    title: "",
    category: "History",
    content: "",
    excerpt: "",
    image_url: "",
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit(formData);
  };

  return (
    <Card className="bg-[#1A1625] border-amber-500/30 p-6 mb-8">
      <div className="flex justify-between items-center mb-6">
        <h3 className="text-2xl font-bold text-amber-300">
          {entry ? 'Edit Lore Entry' : 'Create New Lore Entry'}
        </h3>
        <Button variant="ghost" size="icon" onClick={onCancel}>
          <X className="w-5 h-5" />
        </Button>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-2">
            <Label htmlFor="title">Title</Label>
            <Input
              id="title"
              value={formData.title}
              onChange={(e) => setFormData(prev => ({ ...prev, title: e.target.value }))}
              placeholder="e.g., The Sundering"
              className="bg-[#0A0612] border-amber-500/30 text-gray-200"
              required
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="category">Category</Label>
            <Select
              value={formData.category}
              onValueChange={(value) => setFormData(prev => ({ ...prev, category: value }))}
            >
              <SelectTrigger className="bg-[#0A0612] border-amber-500/30 text-gray-200">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="Region">Region</SelectItem>
                <SelectItem value="History">History</SelectItem>
                <SelectItem value="Faction">Faction</SelectItem>
                <SelectItem value="Legend">Legend</SelectItem>
                <SelectItem value="Character">Character</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>

        <div className="space-y-2">
          <Label htmlFor="excerpt">Excerpt (Brief Summary)</Label>
          <Input
            id="excerpt"
            value={formData.excerpt}
            onChange={(e) => setFormData(prev => ({ ...prev, excerpt: e.target.value }))}
            placeholder="A brief summary..."
            className="bg-[#0A0612] border-amber-500/30 text-gray-200"
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="content">Content</Label>
          <Textarea
            id="content"
            value={formData.content}
            onChange={(e) => setFormData(prev => ({ ...prev, content: e.target.value }))}
            placeholder="Write your lore entry..."
            className="bg-[#0A0612] border-amber-500/30 text-gray-200 min-h-48"
            required
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="image_url">Image URL (optional)</Label>
          <Input
            id="image_url"
            value={formData.image_url}
            onChange={(e) => setFormData(prev => ({ ...prev, image_url: e.target.value }))}
            placeholder="https://..."
            className="bg-[#0A0612] border-amber-500/30 text-gray-200"
                      />
        </div>

        <div className="flex justify-end gap-3 pt-4">
          <Button type="button" variant="outline" onClick={onCancel}>
            Cancel
          </Button>
          <Button
            type="submit"
            disabled={isSubmitting}
            className="bg-gradient-to-r from-amber-600 to-amber-500 hover:from-amber-500 hover:to-amber-600 text-white"
          >
            <Save className="w-4 h-4 mr-2" />
            {isSubmitting ? 'Saving...' : entry ? 'Update' : 'Create'}
          </Button>
        </div>
      </form>
    </Card>
  );
}