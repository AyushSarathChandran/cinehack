from django.db import models
from bson import ObjectId
from djongo import models as djongo_models

class Script(models.Model):
    # This will be the ID created by MongoDB
    # You don't need to define _id explicitly, Djongo handles it
    
    filename = models.CharField(max_length=255)
    upload_date = models.DateTimeField(auto_now_add=True)
    # Store the script content as text, since files are small text scripts (e.g., .txt)
    script_content = models.TextField() 
    
    # Store the AI analysis result (e.g., JSON structure of breakdown)
    analysis_result = models.JSONField(null=True, blank=True)
    
    class Meta:
        # Assuming 'default' is the name of your MongoDB connection in settings.py
        app_label = 'dashboard' 

    def __str__(self):
        return self.filename
class Script(models.Model):
    # You can use Djongo for MongoDB or just store the file path
    file = models.FileField(upload_to='scripts/')
    uploaded_at = models.DateTimeField(auto_now_add=True)
    analysis_result = djongo_models.JSONField(null=True, blank=True)

    def __str__(self):
        return self.file.name