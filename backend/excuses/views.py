from rest_framework.response import Response
from rest_framework.views import APIView

from .serializers import ExcuseSerializer
from .services.naas_service import get_no_reason
from .services.gemini_service import rewrite_excuse


class GenerateExcuseView(APIView):

    def post(self, request):

        serializer = ExcuseSerializer(data=request.data)

        serializer.is_valid(raise_exception=True)

        scenario = serializer.validated_data["scenario"]

        reason = get_no_reason()

        try:

            rewritten = rewrite_excuse(
                scenario,
                reason
            )

        except Exception:

            rewritten = {

                "professional":
                "AI is temporarily unavailable.",

                "funny":
                "AI is taking a coffee break.",

                "corporate":
                "Please try again shortly.",

                "student":
                "The AI skipped class today.",

                "passive_aggressive":
                "Even the AI declined this request."

            }

        return Response(
        {
            "scenario": scenario,
            "base_reason": reason,
            "responses": rewritten
        })