import os
import requests


SERVICE_URL = os.getenv("SERVICE_URL", "http://localhost:5000").rstrip("/")

def main():
    hello = requests.get(f"{SERVICE_URL}/hello", timeout=5)
    time = requests.get(f"{SERVICE_URL}/time", timeout=5)

    print("GET /hello ->", hello.status_code, hello.text)
    print("GET /time  ->", time.status_code, time.text)

if __name__ == "__main__":
    main()
