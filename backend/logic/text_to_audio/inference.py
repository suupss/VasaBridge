from gtts import gTTS
from io import BytesIO
import base64


def text_to_speech(nepali_text):
    tts = gTTS(text=nepali_text, lang='ne')
    audio_bytes = BytesIO()
    tts.write_to_fp(audio_bytes)
    audio_bytes.seek(0)
    audio_base64 = base64.b64encode(audio_bytes.read()).decode('utf-8')
    return audio_base64