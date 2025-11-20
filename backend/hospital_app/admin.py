from django.contrib import admin
from .models import Department, Doctor, Patient, Appointment, MedicalRecord, Billing


@admin.register(Department)
class DepartmentAdmin(admin.ModelAdmin):
    list_display = ['name']
    search_fields = ['name']


@admin.register(Doctor)
class DoctorAdmin(admin.ModelAdmin):
    list_display = ['name', 'specialization', 'department', 'available']
    list_filter = ['specialization', 'department', 'available']
    search_fields = ['name', 'specialization']


@admin.register(Patient)
class PatientAdmin(admin.ModelAdmin):
    list_display = ['name', 'gender', 'contact_number']
    list_filter = ['gender']
    search_fields = ['name']


@admin.register(Appointment)
class AppointmentAdmin(admin.ModelAdmin):
    list_display = ['patient', 'doctor', 'department',
                    'appointment_date', 'appointment_time', 'status']
    list_filter = ['status', 'appointment_date', 'department']
    search_fields = ['patient__name', 'doctor__name']


@admin.register(MedicalRecord)
class MedicalRecordAdmin(admin.ModelAdmin):
    list_display = ['patient', 'doctor', 'record_date']
    list_filter = ['record_date']
    search_fields = ['patient__name', 'doctor__name']


@admin.register(Billing)
class BillingAdmin(admin.ModelAdmin):
    list_display = ['patient', 'amount', 'billing_date', 'due_date', 'status']
    list_filter = ['status', 'billing_date']
    search_fields = ['patient__name']
