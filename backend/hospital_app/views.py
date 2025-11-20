from rest_framework import viewsets, status
from rest_framework.decorators import action
from rest_framework.response import Response
from django.db.models import Count, Sum
from .models import Department, Doctor, Patient, Appointment, MedicalRecord, Billing
from .serializers import *


class DepartmentViewSet(viewsets.ModelViewSet):
    queryset = Department.objects.all()
    serializer_class = DepartmentSerializer


class DoctorViewSet(viewsets.ModelViewSet):
    queryset = Doctor.objects.all()
    serializer_class = DoctorSerializer


class PatientViewSet(viewsets.ModelViewSet):
    queryset = Patient.objects.all()
    serializer_class = PatientSerializer


class AppointmentViewSet(viewsets.ModelViewSet):
    queryset = Appointment.objects.all()
    serializer_class = AppointmentSerializer


class MedicalRecordViewSet(viewsets.ModelViewSet):
    queryset = MedicalRecord.objects.all()
    serializer_class = MedicalRecordSerializer


class BillingViewSet(viewsets.ModelViewSet):
    queryset = Billing.objects.all()
    serializer_class = BillingSerializer


class DashboardViewSet(viewsets.ViewSet):
    @action(detail=False, methods=['get'])
    def stats(self, request):
        total_patients = Patient.objects.count()
        total_doctors = Doctor.objects.count()
        total_appointments = Appointment.objects.count()
        total_departments = Department.objects.count()
        pending_appointments = Appointment.objects.filter(
            status='Scheduled').count()
        completed_appointments = Appointment.objects.filter(
            status='Completed').count()
        total_revenue = Billing.objects.filter(status='Paid').aggregate(Sum('amount'))[
            'amount__sum'] or 0

        stats = {
            'total_patients': total_patients,
            'total_doctors': total_doctors,
            'total_appointments': total_appointments,
            'total_departments': total_departments,
            'pending_appointments': pending_appointments,
            'completed_appointments': completed_appointments,
            'total_revenue': total_revenue,
        }

        serializer = DashboardStatsSerializer(stats)
        return Response(serializer.data)

    @action(detail=False, methods=['get'])
    def recent_appointments(self, request):
        appointments = Appointment.objects.all().order_by(
            '-appointment_date', '-appointment_time')[:10]
        serializer = AppointmentSerializer(appointments, many=True)
        return Response(serializer.data)
