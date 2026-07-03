import matplotlib.pyplot as plt

# --------------------------------------------------------------------------------------------------------------------------
# --------------------------------------------------------------------------------------------------------------------------
# ----------------------------------------FUNÇÕES PRINCIPAIS----------------------------------------------------------------
# --------------------------------------------------------------------------------------------------------------------------
# --------------------------------------------------------------------------------------------------------------------------
# utilizadas para realizar a entrega dos itens especificados na etapa 2 do projeto - seja entregando o resultado esperado, 
# seja organizando a estrutura de dados para melhor manipular os dados
# obs: funções tipadas para melhor visualização e entendimento do argumento a ser colocado e do retorno esperado

def le_arquivo(file:str) -> list:
  """Lê o arquivo e devolve os elementos em formato de lista aninhada"""
  try:
    f = open(file, "r")
  except FileNotFoundError:
    return []
  total = []
  for l in f:
    dados = l.split(",")
    total.append(dados)
  f.close()
  return total
   
def transforma_dicionario(listas: list) -> list:
  """Transforma os dados em uma lista de dicionario, 
    já com as conversões necessárias para cálculo dos campos que contém valores numéricos\n
      {
        "data": string,
        "precip": float,
        "maxima": float,
        "minima": float,
        "horas_insol": float,
        "temp_media": float,
        "um_relativa": float,
        "vel_vento": float
      }
  """
  header = []
  dados = []
  for lista in listas:
    if lista == listas[0]:
      # pego a primeira lista que é o cabeçalho para nomear os campos do dicionario
      for h in lista:
        header.append(h)
      continue
    dado = {
      header[0]: lista[0],
      header[1]: float(lista[1]),
      header[2]: float(lista[2]),
      header[3]: float(lista[3]),
      header[4]: float(lista[4]),
      header[5]: float(lista[5]),
      header[6]: float(lista[6]),
      header[7][:-1]: float(lista[7][:-1])
    }
    dados.append(dado)
  return dados

def agrupa_por_data_e_op(dados:list, mes_init:int, ano_init:int, mes_fim:int, ano_fim:int, option:int) -> tuple[dict, list]:
  """ 
    Agrupa os dados a partir do intervalo de tempo informado e retorna a partir da opção escolhida pelo usuario:\n
    1 - Todos os dados\n
    2 - Precipitação\n
    3 - Temperatura\n
    4 - Umidade e vento\n
    (todos para o intervalo informado)
  """
  # deve retornar um dicionario para realizar as outras consultas e uma lista para transformar em arquivo, 
  # assim uma unica função consegue fazer toda a lógica de agrupamento
  grouped = {}
  grouped_list = []

  # se nao passar option, considerar dados completos
  if option == 0: option = 1

  # se nao passar ano e mes de inicio e fim, considerar os primeiros e ultimos do arquivo
  inicio = dados[0]["data"].split("/")
  fim = dados[len(dados) - 1]["data"].split("/")
  if ano_init == 0: ano_init = int(inicio[2])
  if mes_init == 0: mes_init = int(inicio[1])
  if ano_fim == 0: ano_fim = int(fim[2])
  if mes_fim == 0: mes_fim = int(fim[1])

  init = (ano_init, mes_init)
  end = (ano_fim, mes_fim)
  for dado in dados:
    data_completa = dado["data"].split("/")
    ano = int(data_completa[2])
    mes = int(data_completa[1])

    data_para_comparar = (ano, mes)

    if option == 1:
      d = dado
    elif option == 2:
      d = {
        "data": dado["data"],
        "precipitacao": dado["precip"]
      }
    elif option == 3:
      d = {
        "data": dado["data"],
        "temp_minima": dado["minima"],
        "temp_maxima": dado["maxima"],
        "temp_media": dado["temp_media"]
      }
    elif option == 4:
      d = {
        "data": dado["data"],
        "umidade": dado["um_relativa"],
        "vento": dado["vel_vento"]
      }
    else:
      # se o numero for invalido, mostrar os dados completos
      d = dado
    
    if init <= data_para_comparar <= end:
      if ano not in grouped:
        grouped[ano] = {}
      if mes not in grouped[ano]:
        grouped[ano][mes]= []
      grouped[ano][mes].append(d)
      line = list(d.values())
      s = ""
      for l in line:
        s += str(l) + ","
      grouped_list.append(s[:-1])
  return grouped, grouped_list

def grava_dados(dados:list, option:int):
  """Grava em arquivo texto os dados selecionados pelo usuario"""

  nome_arquivo = "relatorio_meteorologico_"
  if option == 1:
    nome_arquivo += "dados_completos"
    header = "data,precip,maxima,minima,horas_insol,temp_media,um_relativa,vel_vento"
  elif option == 2:
    nome_arquivo += "precipitacao"
    header = "data,precip"
  elif option == 3:
    nome_arquivo += "temperatura"
    header = "data,minima,maxima,temp_media"
  else:
    nome_arquivo += "umidade_e_vento"
    header = "data,um_relativa,vel_vento"
  
  with open(nome_arquivo, "w", encoding="utf-8") as file:
    file.write(header+"\n")
    for dado in dados:
      file.write(dado+"\n")
    file.close()
    
def mes_mais_chuvoso(dados: dict) -> dict:
  """Define o mês mais chuvoso do arquivo informado"""
  max_precipitacao = 0
  mes_mais_chuvoso = ""
  ano_mais_chuvoso = ""
  quantidade_anos = 0
  # primeiro for me dá uma lista de chave/valor ano/dicionario de meses
  for ano, dados_meses in dados.items():
    quantidade_anos += 1
    # segundo for me dá uma lista de chave/valor mes/lista de dados do mes
    for mes, dias_mes in dados_meses.items():
      precip = 0
      # agora pego todos os dados do mes para somar a precipitação
      for dia in dias_mes:
        precip = precip + dia["precip"]
      
      if precip > max_precipitacao:
        max_precipitacao = precip
        mes_mais_chuvoso = int(mes)
        ano_mais_chuvoso = ano
      
  resultado = {
    "mes": converte_mes(mes_mais_chuvoso),
    "ano": ano_mais_chuvoso,
    "quantidade_em_mm": f'{max_precipitacao:.2f}'
  }
  print(f"O mês mais chuvoso dos últimos {quantidade_anos} anos foi {resultado['mes']} do ano de {resultado['ano']}, quando choveu {resultado['quantidade_em_mm']}mm.",)
  return resultado

def media_temperatura_minima(month: int, dados: dict) -> dict:
  """ Calcula a média da temperatura mínima para o mês informado"""
  medias = {}
  for ano, dados_meses in dados.items():
    for mes, dias_mes in dados_meses.items():
      if int(mes) != int(month):
        continue
      else:
        sumTemp = 0
        for dia in dias_mes:
          sumTemp = sumTemp + dia["minima"]
        media = sumTemp / len(dias_mes)
        nome = converte_mes(int(mes))
        chave = f"{nome}/{ano}"
        medias[chave] = float(f"{media:.2f}")
  return medias

def media_geral_temperatura(month: int, dados: dict):
  """ Calcula a média geral de temperatura com base nas médias informadas na media_temperatura_minima()"""
  temps = media_temperatura_minima(month, dados)
  if len(temps) == 0:
    return 0
  soma_temps = sum(temps.values())
  media_geral = soma_temps/len(temps)
  media_geral = round(media_geral, 2)
  nome_mes = converte_mes(month)
  print("\n\n\n")
  print(f"A média geral de temperatura para o mês de {nome_mes} é {media_geral}ºC")

def gera_grafico_temperaturas(medias: dict):
  """Gera gráfico em barras da média de temperaturas mínimas ao longo do período selecionado"""
  mes_ano = medias.keys()
  anos = []
  for ano in mes_ano:
    a = ano.split("/")
    anos.append(a[1])
    mes = a[0]
  eixo_x = anos
  eixo_y = medias.values()
  plt.bar(eixo_x, eixo_y, color="blue")
  plt.title(f"Média de temperatura mínima por ano para o mês de {mes}")
  plt.xlabel("ano", color="gray")
  plt.xticks()
  plt.ylabel("temperatura ºC", color="gray")
  plt.show()


# --------------------------------------------------------------------------------------------------------------------------
# --------------------------------------------------------------------------------------------------------------------------
# ----------------------------------------FUNÇÕES AUXILIARES----------------------------------------------------------------
# --------------------------------------------------------------------------------------------------------------------------
# --------------------------------------------------------------------------------------------------------------------------
# utilizadas para converter alguma informação ou apenas agrupar dados específicos
  
def converte_mes(mes: str) -> str:
  """Converte mês informado com número para o mês por extenso"""
  nomes_meses = {
    1: 'Janeiro',
    2: 'Fevereiro',
    3: 'Março',
    4: 'Abril',
    5: 'Maio',
    6: 'Junho',
    7: 'Julho',
    8: 'Agosto',
    9: 'Setembro',
    10: 'Outubro',
    11: 'Novembro',
    12: 'Dezembro'
  }
  return nomes_meses.get(mes, "Mês inválido")

def ler_datas_comparacao() -> tuple[int, int, int, int]:
  """Utilizada no menu principal, coleta as informações de data que o usuario digitar"""
  while True:
    try:
      print("Informe o mês - em número - que você deseja iniciar a pesquisa, ex: 1 para janeiro:")
      mes_inicio = int(input())
      if 1 <= mes_inicio <= 12:
        break
      else:
        print("Mês inválido,por favor digite um mês válido de 1 a 12")
    except ValueError:
      print("Dado inválido, para continuar você precisa digitar um valor numérico dentro do especificado")
  while True:
    try:
      print("Informe o ano - em número de 4 dígitos - que você deseja iniciar a pesquisa (de 1961 a 2016), ex: 2010")
      ano_inicio = int(input())
      if 1961 <= ano_inicio <= 2016:
        break
      else:
        print("Ano inválido ou fora do período de dados coletados, por favor informe um ano válido:")
    except ValueError:
      print("Dado inválido, para continuar você precisa digitar um valor numérico dentro do especificado")
  while True:
    try:
      print("Informe o mês - em número - que você deseja finalizar a pesquisa, ex: 1 para janeiro:")
      mes_fim = int(input())
      if 1 <= mes_fim  <= 12:
        break
      else:
        print("Mês inválido,por favor digite um mês válido de 1 a 12")
    except ValueError:
      print("Dado inválido, para continuar você precisa digitar um valor numérico dentro do especificado")
  while True:
    try:
      print("Informe o ano - em número de 4 dígitos - que você deseja finalizar a pesquisa, ex: 2010")
      ano_fim = int(input())
      if ano_inicio <= ano_fim <= 2016:
        break
      else:
        print("Ano inválido ou fora do período de dados coletados, por favor informe um ano válido:")
    except ValueError:
      print("Dado inválido, para continuar você precisa digitar um valor numérico dentro do especificado")
  return mes_inicio, ano_inicio, mes_fim, ano_fim

def ler_opcoes_relatorios() -> int:
  """Utilizada no menu principal, coleta a opção de relatório a ser gerado"""
  while True:
    try:
      print("Informe o que você quer consultar:")
      print("1 - Dados completos")
      print("2 - Precipitação")
      print("3 - Temperatura")
      print("4 - Umidade e vento")
      op = int(input())
      if 1 <= op <= 4:
        break
      else :
        print("Opção inválida, por favor informe uma opção válida")
        op = int(input())
    except ValueError:
      print("Dado inválido, para continuar você precisa digitar um valor numérico dentro do especificado")
  return op

def ler_opcoes_mes_chuvoso() -> tuple[int, int, int, int]:
  """Utilizada no menu principal, coleta informações referente ao intervalo de tempo que o usuario deseja
      visualizar do mês mais chuvoso - se do arquivo inteiro ou dos ultimos 10 anos
  """
  while True:
    try:
      print("Você deseja visualizar o mês mais chuvoso do arquivo inteiro ou dos últimos 10 anos (2007 a 2016)?")
      print("Digite 1 para arquivo inteiro e 2 para os últimos 10 anos")
      choice = int(input())
      if choice == 1 or choice == 2:
        break
      else:
        print("Opção inválida, por favor digite 1 ou 2")
    except ValueError:
      print("Dado inválido, para continuar você precisa digitar um valor numérico dentro do especificado")
  if choice == 2:
    mi, ai, mf, af = 1, 2007, 6, 2016
  else:
    mi, ai, mf, af = 0, 0, 0, 0
  return mi, ai, mf, af


def ler_menu_media_temperatura() -> int:
  """Utilizada no menu principal, coleta o mês que o usuario deseja visualizar a media de temperatura mínima"""

  while True:
    try:
      print("Insira o mês - em número - que você deseja visualizar a média de temperatura mínima dos anos entre 2006 e 2016:")
      mes = int(input())
      if 1 <= mes <= 12:
        break
      else:
        print("Mês inválido, por favor digite um número válido (de 1 a 12):")
    except ValueError:
      print("Dado inválido, para continuar você precisa digitar um valor numérico dentro do especificado")
  return mes

def ler_menu_grafico() -> int:
  """Utilizada no menu principal, coleta o mês que o usuario deseja visualizar o gráfico da media de temperatura mínima"""

  while True:
    try:
      print("Insira o mês - em número - que você deseja visualizar o gráfico da média de temperatura mínima:")
      mes = int(input())
      if 1 <= mes <= 12:
        break
      else:
        print("Mês inválido, por favor digite um número válido (de 1 a 12):")
    except ValueError:
      print("Dado inválido, para continuar você precisa digitar um valor numérico dentro do especificado")
  return mes

def ler_menu_media_geral() -> int:
  """Utilizada no menu principal, coleta o mês que o usuario deseja visualizar a media geral de temperatura minima"""

  while True:
    try:
      print("Insira o mês - em número - que você deseja visualizar a média geral de temperatura mínima:")
      mes = int(input())
      if 1 <= mes <= 12:
        break
      else:
        print("Mês inválido, por favor digite um número válido (de 1 a 12):")
    except ValueError:
      print("Dado inválido, para continuar você precisa digitar um valor numérico dentro do especificado")
  return mes

# --------------------------------------------------------------------------------------------------------------------------
# --------------------------------------------------------------------------------------------------------------------------
# ----------------------------------------CICLO DO PROGRAMA-----------------------------------------------------------------
# --------------------------------------------------------------------------------------------------------------------------
# --------------------------------------------------------------------------------------------------------------------------
# menu de seleção das opções

def ler_programa():
  while True:
    try:
      print("\n\n\n--------- M E N U ---------")
      print("1 - Gerar relatorios")
      print("2 - Mês mais chuvoso")
      print("3 - Média da temperatura mínima de um determinado mês")
      print("4 - Gráfico da média de temperatura mínima de um determinado mês")
      print("5 - Média geral da temperatura mínima de um determinado mês")
      print("0 - Sair")
      print("Informe a opção desejada:")
      choice = int(input())
      if choice == 0:
        print("Fim do programa")
        break
      else:
        csv = le_arquivo('Anexo_Arquivo_Dados_Projeto_Logica_e_programacao_de_computadores.csv')
        dados = transforma_dicionario(csv)
        if choice == 1:
          mi, ai, mf, af = ler_datas_comparacao()
          o = ler_opcoes_relatorios()
          print("\n\n")
          _, grouped_list = agrupa_por_data_e_op(dados, mi, ai, mf, af, o)
          grava_dados(grouped_list, o)
        else:
          if choice == 2:
            mi, ai, mf, af = ler_opcoes_mes_chuvoso()
            dados_mes_chuvoso, _ = agrupa_por_data_e_op(dados, mi, ai, mf, af, 1)
            print("\n\n")
            mes = mes_mais_chuvoso(dados_mes_chuvoso)
          else:
            if choice == 3:
              mes = ler_menu_media_temperatura()
              dados_temp_minima, _ = agrupa_por_data_e_op(dados, 1, 2006, 6, 2016, 1)
              print("\n\n")
              medias = media_temperatura_minima(mes, dados_temp_minima)
              print(medias)
            else:
              if choice == 4: 
                mes = ler_menu_grafico()
                dados_grafico, _ = agrupa_por_data_e_op(dados, 1, 2006, 6, 2016, 1)
                medias = media_temperatura_minima(mes, dados_grafico)
                gera_grafico_temperaturas(medias)
              else:
                if choice == 5:
                  mes = ler_menu_media_geral()
                  dados_media_geral, _ = agrupa_por_data_e_op(dados, 1, 2006, 6, 2016, 1)
                  print("\n\n")
                  media_geral_temperatura(mes, dados_media_geral)
                else:
                  print("Opção inválida")
    except ValueError:
      print("Dado inválido, para continuar você precisa digitar um valor numérico dentro do especificado")

ler_programa()
