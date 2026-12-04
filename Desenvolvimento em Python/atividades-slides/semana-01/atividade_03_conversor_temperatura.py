"""Exercício guiado: conversão de Celsius para Fahrenheit e Kelvin."""


def converter_temperatura(celsius):
    """Retorna Fahrenheit e Kelvin para uma temperatura em Celsius."""
    fahrenheit = celsius * 9 / 5 + 32
    kelvin = celsius + 273.15
    return fahrenheit, kelvin


def main():
    celsius = float(input("Temp em °C: "))
    fahrenheit, kelvin = converter_temperatura(celsius)
    print(f"{celsius}°C = {fahrenheit:.1f}°F = {kelvin:.1f}K")


if __name__ == "__main__":
    main()

